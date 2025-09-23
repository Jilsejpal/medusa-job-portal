// storage-adapter-import-placeholder
import { postgresAdapter } from '@payloadcms/db-postgres'

import sharp from 'sharp' // sharp-import
import path from 'path'
import { buildConfig, PayloadRequest } from 'payload'
import { fileURLToPath } from 'url'

import { Categories } from './collections/Categories'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Posts } from './collections/Posts'
import { Users } from './collections/Users'
import { Footer } from './Footer/config'
import { Header } from './Header/config'
import { plugins } from './plugins'
import { defaultLexical } from '@/fields/defaultLexical'
import { getServerSideURL } from './utilities/getURL'
import { Faqs } from './collections/Faqs'
import { Testimonials } from './collections/Testimonials'
import { Blogs } from './collections/Blogs'
import { ContractorInfo } from './collections/ContractorInfo'
import { ConsultantInfoFreelancerInfo } from './collections/ConsultantInfoFreelancerInfo'
import { EntityType } from './collections/EntityType'
import { JobTitle } from './collections/JobTitle'
import { SalaryRange } from './collections/SalaryRange'
import { Experience } from './collections/Experience'
import { TrainerInfo } from './collections/TrainerInfo'
import { SocilaMedia } from './collections/SocialMedia'
import { Skills } from './collections/Skills'
import { Projects } from './collections/Projects'
import { jobLocation } from './collections/jobLocation'
import { JobCategory } from './collections/JobCategory'
import { IndustrySpecialization } from './collections/IndustrySpecialization'
import { CompanyInfo } from './collections/CompanyInfo'
import { Contact } from './collections/Contact'
import { Qualifications } from './collections/Qualifications'
import { JobSeekerInfo } from './collections/JobSeekerInfo'
import { CampusPlacementInfo } from './collections/CampusPlacementInfo'
import { Profile } from './collections/Profile'
import { JobPost } from './collections/JobPost'
import { JobApplication } from './collections/JobApplication'
import { Inquiry } from './collections/Inquiry'
import { Newsletter } from './collections/Newsletter'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    components: {
      // The `BeforeLogin` component renders a message that you see while logging into your admin panel.
      // Feel free to delete this at any time. Simply remove the line below.
      beforeLogin: ['@/components/BeforeLogin'],
      // The `BeforeDashboard` component renders the 'welcome' block that you see after logging into your admin panel.
      // Feel free to delete this at any time. Simply remove the line below.
      beforeDashboard: ['@/components/BeforeDashboard'],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
    user: Users.slug,
    livePreview: {
      breakpoints: [
        {
          label: 'Mobile',
          name: 'mobile',
          width: 375,
          height: 667,
        },
        {
          label: 'Tablet',
          name: 'tablet',
          width: 768,
          height: 1024,
        },
        {
          label: 'Desktop',
          name: 'desktop',
          width: 1440,
          height: 900,
        },
      ],
    },
  },
  // This config helps us configure global or default features that the other editors can inherit
  editor: defaultLexical,
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
  }),
  collections: [
    Pages,
    Posts,
    Media,
    Categories,
    Users,
    Faqs,
    Testimonials,
    Blogs,
    ContractorInfo,
    ConsultantInfoFreelancerInfo,
    EntityType,
    JobTitle,
    SalaryRange,
    Experience,
    TrainerInfo,
    SocilaMedia,
    Skills,
    Projects,
    jobLocation,
    JobCategory,
    IndustrySpecialization,
    CompanyInfo,
    Contact,
    Qualifications,
    JobSeekerInfo,
    CampusPlacementInfo,
    Profile,
    JobPost,
    JobApplication,
    Inquiry,
    Newsletter,
  ],
  cors: [getServerSideURL()].filter(Boolean),
  globals: [Header, Footer],
  plugins: [
    ...plugins,
    // storage-adapter-placeholder
  ],
  secret: process.env.PAYLOAD_SECRET,
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  jobs: {
    access: {
      run: ({ req }: { req: PayloadRequest }): boolean => {
        // Allow logged in users to execute this endpoint (default)
        if (req.user) return true

        // If there is no logged in user, then check
        // for the Vercel Cron secret to be present as an
        // Authorization header:
        const authHeader = req.headers.get('authorization')
        return authHeader === `Bearer ${process.env.CRON_SECRET}`
      },
    },
    tasks: [],
  },
})
