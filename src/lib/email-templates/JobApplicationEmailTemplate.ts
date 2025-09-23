import { formatDateTime } from '@/utilities/formatDateTime'

export const JobApplicationEmailTemplate = ({
  data,
  recipientType = 'applicant',
}: {
  data: any
  recipientType?: 'applicant' | 'recruiter'
}) => {
  const jobApp = data || {}
  const applicantProfile = data.applicantProfile
  const job = jobApp.appliedJob || {}
  const jobTitle = job.jobsTitle?.title || 'Job'
  const company = job.profile || {}
  const companyName = company.companyName || company.fullName || 'Company'
  const companyProfileUrl = `${process.env.NEXT_PUBLIC_SERVER_URL}/profiles/${company.type || 'company'}/${company.slug || ''}`
  const applicantProfileUrl = `${process.env.NEXT_PUBLIC_SERVER_URL}/profiles/${applicantProfile.type || 'jobSeeker'}/${applicantProfile.slug || ''}`
  const jobUrl = `${process.env.NEXT_PUBLIC_SERVER_URL}/jobs/${job.id || ''}`

  const jobLocations =
    (job.joblocation || [])
      .map((l: any) => l.jobsLocation)
      .filter(Boolean)
      .join(', ') || 'Not specified'
  const qualifications =
    (job.jobQualifications || [])
      .map((q: any) => q.qualification)
      .filter(Boolean)
      .join(', ') || 'Not specified'
  const experience = job.experience || 'Not specified'
  const salary = job.jobSalaryRange?.salary || 'Not specified'
  const jobType = job.jobType || 'Not specified'
  const quantity = job.quantity ?? 'Not specified'
  const gender = (job.gender || []).join(', ') || 'Not specified'
  const noticePeriod = job.noticePeriod || 'Not specified'

  const appliedOn = formatDateTime(jobApp.createdAt || '')

  // Applicant identity fallbacks
  const applicantEmail = jobApp.applicantEmail || 'Not provided'
  const applicantName = applicantEmail.split('@')[0] || 'Applicant'

  // Greeting / subject adjustments
  const subjectForApplicant = `Your application for ${jobTitle} at ${companyName}`
  const subjectForRecruiter = `New application for ${jobTitle} — ${applicantEmail}`

  const subject = recipientType === 'recruiter' ? subjectForRecruiter : subjectForApplicant

  // Personalized greeting
  const greeting =
    recipientType === 'recruiter'
      ? company.primaryContactPerson?.primaryContactPersonName ||
        `Hiring Team at ${companyName}` ||
        company.fullName
      : applicantName

  // CTA buttons (style kept consistent)
  const viewJobButton = `<a href="${jobUrl}" style="display:inline-block; padding:12px 20px; background-color:#eb9e37; color:#fff; font-weight:bold; text-decoration:none; border-radius:5px; margin-right:8px;">View Job</a>`
  const viewProfileButton = `<a href="${companyProfileUrl}" style="display:inline-block; padding:12px 20px; background-color:#ffffff; color:#0a175b; font-weight:bold; text-decoration:none; border-radius:5px; border:1px solid rgba(0,0,0,0.08);">View Profile</a>`
  const viewApplicantProfileButton = `<a href="${applicantProfileUrl}" style="display:inline-block; padding:12px 20px; background-color:#ffffff; color:#0a175b; font-weight:bold; text-decoration:none; border-radius:5px; border:1px solid rgba(0,0,0,0.08);">View Applicant Profile</a>`

  // Compose role-specific intro
  const roleIntro =
    recipientType === 'recruiter'
      ? `<p style="line-height:1.6; margin-bottom:8px;">Hello <strong style="color:#eb9e37;">${greeting}</strong>,<br/>A new candidate has applied for <strong style="color:#eb9e37;">${jobTitle}</strong>. See the details below and review the application.</p>`
      : `<p style="line-height:1.6; margin-bottom:8px;">Hello <strong style="color:#eb9e37;">${greeting}</strong>,<br/>Thanks for applying to <strong style="color:#eb9e37;">${jobTitle}</strong> at <strong style="color:#eb9e37;">${companyName}</strong>. We received your application — here are the details we recorded.</p>`

  // Role-specific additional note
  const roleNote =
    recipientType === 'recruiter'
      ? `<p style="line-height:1.6; margin-bottom:20px;">You can also open the job post using the View Job button.</p>`
      : `<p style="line-height:1.6; margin-bottom:20px;">We'll share updates on your application status. The recruiter will review it and reach out if shortlisted.</p>`

  return `<!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
      <title>Bharat Rojgar - ${subject}</title>
    </head>
    <body style="margin:0; padding:0; font-family: Arial, sans-serif; background-color:#f4f4f4;">

      <!-- Header -->
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#fff; padding:20px 0;">
        <tr>
          <td align="center">
            <table cellpadding="0" cellspacing="0" style="margin:0 auto; text-align:center;">
              <tr>
                <td align="center" style="display:block;">
                  <img src="${process.env.MINIO_S3_ENDPOINT}/${process.env.MINIO_S3_BUCKET}/logo.png" 
                       alt="Bharat Rojgar" width="60" style="display:block; margin:0 auto;" />
                  <h1 style="color:#0a175b; font-size:24px; font-weight:bold; margin:10px 0 0; text-align:center;">
                    Bharat Rojgar
                  </h1>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>

      <!-- Body -->
      <table width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td align="center" style="padding:30px 15px;">
            <table width="600" cellpadding="0" cellspacing="0" style="background-color:#0a175b; border-radius:8px; overflow:hidden; box-shadow:0 4px 12px rgba(0,0,0,0.1); max-width:600px; width:100%;">
              <tr>
                <td style="padding:30px; text-align:left; color:#fff;">
                  <h2 style="color:#fff; margin-bottom:15px;">${recipientType === 'recruiter' ? 'New Application Submitted' : 'Application Received'}</h2>

                  ${roleIntro}

                  <p style="line-height:1.6; margin-bottom:8px;">
                    <strong style="color:#fff;">Applied on:</strong> <span style="color:#f1f1f1;">${appliedOn}</span>
                  </p>

                  <!-- Applicant details -->
                  <h3 style="color:#fff; margin-bottom:10px;">Applicant Details</h3>
                  <table width="100%" cellpadding="8" cellspacing="0" style="background:#f9f9f9; border:1px solid #eee; border-radius:6px; margin-bottom:20px;">
                    <tr>
                      <td style="font-weight:bold; color:#0a175b; width:160px;">Name:</td>
                      <td style="color:#333;">${applicantName}</td>
                    </tr>
                    <tr>
                      <td style="font-weight:bold; color:#0a175b;">Email:</td>
                      <td style="color:#333;">${applicantEmail}</td>
                    </tr>
                  </table>

                  <!-- Job details -->
                  <h3 style="color:#fff; margin-bottom:10px;">Job Details</h3>
                  <table width="100%" cellpadding="8" cellspacing="0" style="background:#f9f9f9; border:1px solid #eee; border-radius:6px; margin-bottom:20px;">
                    <tr>
                      <td style="font-weight:bold; color:#0a175b; width:160px;">Job Title:</td>
                      <td style="color:#333;">${jobTitle}</td>
                    </tr>
                    <tr>
                      <td style="font-weight:bold; color:#0a175b;">Company:</td>
                      <td style="color:#333;"><a href="${companyProfileUrl}" style="color:#0a175b; text-decoration:none;">${companyName}</a></td>
                    </tr>
                    <tr>
                      <td style="font-weight:bold; color:#0a175b;">Locations:</td>
                      <td style="color:#333;">${jobLocations}</td>
                    </tr>
                    <tr>
                      <td style="font-weight:bold; color:#0a175b;">Qualifications:</td>
                      <td style="color:#333;">${qualifications}</td>
                    </tr>
                    <tr>
                      <td style="font-weight:bold; color:#0a175b;">Experience:</td>
                      <td style="color:#333;">${experience}</td>
                    </tr>
                    <tr>
                      <td style="font-weight:bold; color:#0a175b;">Salary:</td>
                      <td style="color:#333;">${salary}</td>
                    </tr>
                    <tr>
                      <td style="font-weight:bold; color:#0a175b;">Job Type:</td>
                      <td style="color:#333; text-transform:capitalize;">${jobType}</td>
                    </tr>
                    <tr>
                      <td style="font-weight:bold; color:#0a175b;">Openings:</td>
                      <td style="color:#333;">${quantity}</td>
                    </tr>
                    <tr>
                      <td style="font-weight:bold; color:#0a175b;">Gender:</td>
                      <td style="color:#333;">${gender}</td>
                    </tr>
                    <tr>
                      <td style="font-weight:bold; color:#0a175b;">Notice Period:</td>
                      <td style="color:#333;">${noticePeriod}</td>
                    </tr>
                  </table>

                  ${roleNote}

                  <div style="text-align:center; margin-bottom:20px;">
                    ${viewJobButton}
                    ${recipientType === 'recruiter' ? viewApplicantProfileButton : viewProfileButton} 
                  </div>

                  <p style="line-height:1.6; margin-bottom:0; color:#fff;">
                    Thank you for using <strong>Bharat Rojgar</strong>.
                    ${recipientType === 'recruiter' ? ' Please review and contact the candidate if they match the requirements.' : ' We will keep you updated on your application status.'}
                  </p>

                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>

      <!-- Footer -->
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#0a175b; padding:20px; margin-top:30px;">
        <tr>
          <td align="center" style="text-align:center;">
            <p style="color:white; margin:0; font-size:14px; text-align:center;">
              &copy; ${new Date().getFullYear()} Bharat Rojgar. All rights reserved.
            </p>
          </td>
        </tr>
      </table>

    </body>
  </html>`
}
