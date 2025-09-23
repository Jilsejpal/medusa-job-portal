export const ResetPasswordEmailTemplate = ({ email, token }: { email: string; token: string }) => {
  return `<!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
      <title>Bharat Rojgar - Reset Password</title>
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
                  <h2 style="color:#fff; margin-bottom:15px;">Reset Your Password</h2>
                  
                  <p style="line-height:1.6; margin-bottom:20px;">
                    Hello <strong style="color:#eb9e37;">${email || 'User'}</strong>,  
                    We received a request to reset the password for your Bharat Rojgar account.  
                    Click the button below to set a new password.
                  </p>

                  <div style="text-align:center; margin:30px 0;">
                    <a href="${process.env.NEXT_PUBLIC_SERVER_URL}/reset-password?token=${token}" 
                       style="display:inline-block; padding:12px 25px; background-color:#eb9e37; color:#fff; font-weight:bold; text-decoration:none; border-radius:5px;">
                      Change Password
                    </a>
                  </div>

                  <p style="line-height:1.6; margin-bottom:20px;">
                    If you did not request this, you can safely ignore this email.  
                    This link will expire in <strong>30 minutes</strong> for security reasons.
                  </p>

                  <p style="line-height:1.6; margin-bottom:0;">
                    Thank you,  
                    <br/><strong>Bharat Rojgar Team</strong>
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
