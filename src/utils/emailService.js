const RESEND_FROM = 'Strands AI Hub <onboarding@resend.dev>';
const RESEND_URL = '/api/resend/emails';

let rateLimitStore = {};

export async function checkRateLimit(identifier, maxRequests = 3, windowMs = 60000) {
  const now = Date.now();
  const windowStart = now - windowMs;

  if (!rateLimitStore[identifier]) {
    rateLimitStore[identifier] = [];
  }

  rateLimitStore[identifier] = rateLimitStore[identifier].filter(
    (timestamp) => timestamp > windowStart
  );

  if (rateLimitStore[identifier].length >= maxRequests) {
    const oldestRequest = rateLimitStore[identifier];
    const retryAfter = Math.ceil((oldestRequest + windowMs - now) / 1000);

    return {
      success: false,
      remaining: 0,
      retryAfter,
      message: `Rate limit exceeded. Try again in ${retryAfter} seconds.`,
    };
  }

  rateLimitStore[identifier].push(now);

  return {
    success: true,
    remaining: maxRequests - rateLimitStore[identifier].length,
    retryAfter: 0,
    message: 'Request allowed',
  };
}

async function postEmail(payload) {
  const response = await fetch(RESEND_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error);
  }

  return response.json();
}

export async function sendHairScanReportEmail(userEmail, userName, scanData) {
  try {
    const { hairScore, hairType, scalpCondition, primaryConcern, routineAction } = scanData;

    const data = await postEmail({
      from: RESEND_FROM,
      to: [' '],//email
      subject: `Your Customized Strands Diagnostics [Score: ${hairScore}/100]`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Strands Report</title>
          <style>
            body { margin: 0; padding: 0; background-color: #FFF5E1; font-family: 'Playfair Display', 'Didot', 'Georgia', serif; -webkit-font-smoothing: antialiased; }
            table { border-spacing: 0; border-collapse: collapse; width: 100%; }
            td { padding: 0; }
            p, span, td, th { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; }
            .wrapper { width: 100%; table-layout: fixed; background-color: #FFF5E1; padding-bottom: 60px; padding-top: 60px; }
            .main-table { max-width: 540px; background-color: #FAF3E0; margin: 0 auto; overflow: hidden; border: 1px solid #D2B48C; }
            
            /* Minimal Minimalist Header */
            .header-banner { background-color: #FAF3E0; padding: 48px 40px 32px 40px; text-align: center; }
            .logo-text { color: #4B2E2E; font-size: 22px; font-weight: 300; letter-spacing: 10px; display: inline-block; font-family: 'Georgia', serif; }
            .header-divider { height: 1px; width: 60px; background-color: #D2B48C; margin: 24px auto 0 auto; }
            
            .content-body { padding: 32px 44px 48px 44px; background-color: #FAF3E0; }
            .greeting-title { color: #4B2E2E; font-size: 20px; font-weight: 400; margin-top: 0; margin-bottom: 16px; font-family: 'Georgia', serif; font-style: italic; letter-spacing: 0.5px; }
            .intro-text { color: #4B2E2E; opacity: 0.8; font-size: 14px; line-height: 1.7; margin-top: 0; margin-bottom: 40px; font-weight: 300; }
            
            /* Premium Matrix Layout */
            .matrix-section { margin-bottom: 44px; border-top: 1px solid #D2B48C; border-bottom: 1px solid #D2B48C; padding: 32px 4px; }
            .score-display-box { margin-bottom: 32px; text-align: left; }
            .score-number { font-size: 54px; font-weight: 300; color: #4B2E2E; font-family: 'Georgia', serif; display: inline-block; line-height: 1; vertical-align: middle; }
            .score-label { display: inline-block; font-size: 11px; color: #4B2E2E; opacity: 0.5; font-weight: 600; text-transform: uppercase; letter-spacing: 2px; margin-left: 14px; vertical-align: middle; line-height: 1.3; }
            
            .metric-table th { text-align: left; font-size: 11px; color: #4B2E2E; opacity: 0.45; font-weight: 700; text-transform: uppercase; letter-spacing: 2px; padding-bottom: 20px; width: 35%; vertical-align: top; }
            .metric-table td { font-size: 14px; color: #4B2E2E; font-weight: 400; padding-bottom: 20px; line-height: 1.4; }
            .metric-row-last th, .metric-row-last td { padding-bottom: 0; }
            
            /* Subtle Apothecary-Style Action Card */
            .action-panel { background-color: #FFF5E1; border: 1px dashed #D2B48C; padding: 28px; margin-bottom: 44px; text-align: left; }
            .action-title { font-size: 11px; font-weight: 700; color: #4B2E2E; letter-spacing: 2px; margin-top: 0; margin-bottom: 12px; text-transform: uppercase; opacity: 0.8; }
            .action-desc { font-size: 13px; color: #4B2E2E; opacity: 0.85; line-height: 1.7; margin: 0; font-weight: 300; }
            
            /* Sophisticated Ghost-Style Button */
            .cta-button { display: inline-block; background-color: #4B2E2E; color: #F7E7CE !important; font-size: 12px; font-weight: 600; text-decoration: none; padding: 16px 36px; letter-spacing: 2px; text-align: center; border: 1px solid #4B2E2E; text-transform: uppercase; }
            
            /* Airy Editorial Footer */
            .footer-block { text-align: center; padding: 48px 44px; background-color: #FFF5E1; border-top: 1px solid #D2B48C; }
            .footer-text { color: #4B2E2E; opacity: 0.6; font-size: 11px; line-height: 1.8; margin: 0; font-weight: 300; letter-spacing: 0.3px; }
            .footer-links { margin-top: 18px; margin-bottom: 24px; }
            .footer-links a { color: #4B2E2E; font-weight: 400; text-decoration: none; font-size: 11px; margin: 0 12px; letter-spacing: 1px; text-transform: uppercase; opacity: 0.8; border-bottom: 1px solid transparent; }
            .footer-links a:hover { border-bottom: 1px solid #4B2E2E; }
          </style>
        </head>
        <body>
          <center class="wrapper">
            <table class="main-table">
              <!-- ARCHITECTURAL TYPOGRAPHY HEADER -->
              <tr>
                <td class="header-banner">
                  <span class="logo-text">S T R A N D S</span>
                  <div class="header-divider"></div>
                </td>
              </tr>
              
              <!-- MINIMALIST EDITORIAL CONTENT -->
              <tr>
                <td class="content-body">
                  <h2 class="greeting-title">Dear ${userName || 'User'},</h2>
                  <p class="intro-text">
                    Your diagnostic hair assessment has been compiled. By cross-mapping individual follicle spacing geometry with localized lipid levels, our laboratory analysis engines have generated your structural baseline snapshot profile below.
                  </p>
                  
                  <!-- CLEAN ASYMMETRICAL SCORE & METRIC BLOCK -->
                  <div class="matrix-section">
                    <div class="score-display-box">
                      <span class="score-number">${hairScore}</span>
                      <span class="score-label">Follicle Health<br>Index Quotient</span>
                    </div>
                    
                    <table class="metric-table">
                      <tr>
                        <th>Profile Type</th>
                        <td>${hairType}</td>
                      </tr>
                      <tr>
                        <th>Environment</th>
                        <td>${scalpCondition}</td>
                      </tr>
                      <tr class="metric-row-last">
                        <th>Focus Area</th>
                        <td style="font-weight: 600; letter-spacing: -0.2px;">${primaryConcern}</td>
                      </tr>
                    </table>
                  </div>

                  <!-- REFINED RECOMENDATION FORMULATION BOX -->
                  <div class="action-panel">
                    <div class="action-title">Prescribed Formulation Matrix</div>
                    <p class="action-desc">${routineAction}</p>
                  </div>

                  <!-- CLEAN CALL TO ACTION LINK -->
                  <center style="margin-top: 12px;">
                    <a href="https: " class="cta-button">View Full Profile</a>
                  </center>
                </td>
              </tr>
              
              <!-- CLEAN MINIMALIST LAB FOOTER -->
              <tr>
                <td class="footer-block">
                  <p class="footer-text" style="font-weight: 600; opacity: 0.8; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 4px;">Strands Laboratories</p>
                  <p class="footer-text" style="font-style: italic;">Computer Vision Matrix & Precision Botanical Chemistry</p>
                  <div class="footer-links">
                    <a href="https: ">Shop</a>
                    <a href="https: ">Diary</a>
                    <a href="https: ">Support Desk</a>
                  </div>
                  <p class="footer-text" style="font-size: 10px; opacity: 0.4; line-height: 1.5;">
                    Diagnostic transmission timestamp: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} (IST).<br>
                    Confidential analytical data document. System authorized execution wrapper.
                  </p>
                </td>
              </tr>
            </table>
          </center>
        </body>
        </html>
      `,
    });
return { success: true, id: data.id, message: 'Premium text-branded report email dispatched!' };} catch (error) {console.error('Hair scan email error:', error);return { success: false, message: error.message };}}

 
 