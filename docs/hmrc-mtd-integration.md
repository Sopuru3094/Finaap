# HMRC Making Tax Digital (MTD) Integration

## Overview

Finaap integrates with HMRC's Making Tax Digital for Income Tax APIs to provide real-time tax calculations and automated quarterly submissions.

## Features

### 1. Real-Time Tax Calculations
- Fetch actual tax liability from HMRC based on submitted data
- Automatic calculation of Income Tax and National Insurance
- Quarterly payment schedule generation
- Tax bracket breakdown (Basic Rate 20%, Higher Rate 40%, Additional Rate 45%)

### 2. OAuth Authentication
- Secure Government Gateway login flow
- OAuth 2.0 standard implementation
- Access token management with automatic refresh
- Encrypted token storage

### 3. Quarterly Submissions
- Submit income and expense updates to HMRC
- Automatic calculation triggers after submission
- Status tracking for each quarterly period
- Compliance with MTD requirements

## Setup Instructions

### Environment Variables Required

\`\`\`env
# HMRC MTD Credentials (from HMRC Developer Hub)
HMRC_CLIENT_ID=your_client_id
HMRC_CLIENT_SECRET=your_client_secret
HMRC_REDIRECT_URI=https://yourapp.com/api/hmrc/callback

# Application URL
NEXT_PUBLIC_APP_URL=https://yourapp.com
\`\`\`

### Registration with HMRC

1. Create account at [HMRC Developer Hub](https://developer.service.hmrc.gov.uk/)
2. Register your application
3. Configure OAuth redirect URI
4. Enable scopes: `read:self-assessment` and `write:self-assessment`
5. Copy Client ID and Client Secret to environment variables

## API Endpoints

### Connect to HMRC
\`\`\`typescript
GET /api/hmrc/auth?userId={userId}
// Redirects to HMRC Government Gateway
\`\`\`

### Fetch Tax Calculation
\`\`\`typescript
POST /api/hmrc/calculate
Body: { userId: string, taxYear: string }
Response: { success: boolean, calculation: HMRCTaxCalculation }
\`\`\`

### Submit Quarterly Update
\`\`\`typescript
POST /api/hmrc/submit-quarterly
Body: { userId, taxYear, incomes: [], expenses: [] }
Response: { success: boolean, calculationId: string }
\`\`\`

## Data Flow

1. **User Initiates Connection**: Clicks "Connect HMRC MTD" button
2. **OAuth Flow**: Redirected to Government Gateway for authorization
3. **Token Exchange**: Authorization code exchanged for access/refresh tokens
4. **Token Storage**: Tokens stored securely in database
5. **Real-Time Sync**: Tax calculations fetched from HMRC on demand
6. **Quarterly Submissions**: Income/expense data submitted each quarter

## Tax Calculation Schema

\`\`\`typescript
{
  taxYear: "2024-25",
  totalIncome: 45000,
  totalDeductions: 8500,
  taxableIncome: 36500,
  incomeTaxDue: 7300,
  nationalInsurance: 3896.40,
  totalTaxLiability: 11196.40,
  quarterlyPayments: [
    { quarter: "Q1", dueDate: "2025-04-15", amount: 2799.10, status: "pending" }
  ],
  breakdown: {
    personalAllowance: 12570,
    basicRateIncome: 36500,
    basicRateTax: 7300,
    // ... more details
  }
}
\`\`\`

## Security Considerations

- OAuth tokens encrypted at rest
- HTTPS required for all API calls
- Token refresh handled automatically
- Government Gateway provides user authentication
- No storage of HMRC passwords

## Testing

Use HMRC's test environment during development:
- Test API Base: `https://test-api.service.hmrc.gov.uk`
- Test Government Gateway accounts available
- Sandbox data for tax calculations

## Production Checklist

- [ ] Register production application with HMRC
- [ ] Configure production OAuth credentials
- [ ] Switch API base URL to production
- [ ] Test with real Government Gateway account
- [ ] Implement proper error handling
- [ ] Set up monitoring for API failures
- [ ] Configure webhook for HMRC notifications

## Support

- HMRC Developer Hub: https://developer.service.hmrc.gov.uk/
- MTD API Documentation: https://developer.service.hmrc.gov.uk/api-documentation/docs/api/service/individual-calculations-api
- Technical Support: developer.support@hmrc.gov.uk
