export const ProfileRegisterEmailTemplate = ({ data }: { data: any }) => {
  return `<!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
      <title>Bharat Rojgar - Profile Registration</title>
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
                  <h2 style="color:#fff; margin-bottom:15px;">Welcome to Bharat Rojgar!</h2>
                  
                  <p style="line-height:1.6; margin-bottom:20px;">
                    Welcome to <strong style="color:#eb9e37;">Bharat Rojgar</strong>!  
                    Your <strong style="color:#eb9e37; text-transform:capitalize;">${data.type}</strong> account has been successfully created.  
                    You can now explore opportunities, connect with professionals, and showcase your expertise.
                  </p>

                  <ul style="line-height:1.6; margin:0 0 20px 20px; padding:0; color:#fff;">
                    <li>Complete your profile to attract the right connections.</li>
                    <li>Search and connect with companies, freelancers, trainers, consultants, contractors, and job seekers.</li>
                    <li>Post jobs, projects, or services to grow your network and business.</li>
                    <li>Stay updated with the latest opportunities and industry trends.</li>
                  </ul>

                  <p style="line-height:1.6; margin-bottom:25px;">
                    We’re excited to be part of your journey and look forward to seeing you thrive!
                  </p>

                  <p style="line-height:1.6; margin-bottom:25px;">
                    To view your profile, click the button below:
                  </p>

                  <div style="text-align:center; margin-bottom:30px;">
                    <a href="${process.env.NEXT_PUBLIC_SERVER_URL}/profiles/${data.type}/${data.slug}" 
                       style="display:inline-block; padding:12px 25px; background-color:#eb9e37; color:#fff; font-weight:bold; text-decoration:none; border-radius:5px;">
                      View My Profile
                    </a>
                  </div>

                  <p style="line-height:1.6; margin-bottom:0;">
                    Thank you for choosing <strong>Bharat Rojgar</strong>.  
                    Together, let’s build your career success.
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
