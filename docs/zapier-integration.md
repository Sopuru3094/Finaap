# Zapier Integration Guide

## Overview
This guide explains how to set up Zapier to automatically classify expenses using OpenAI when new transactions are added to your Finaap account.

## Setup Steps

### 1. Create a Zapier Account
Sign up at [zapier.com](https://zapier.com) if you don't have an account.

### 2. Create a New Zap

**Trigger Options:**
- **Email Parser**: Forward expense receipts to Zapier email
- **Google Sheets**: Add rows to a Google Sheet
- **Bank Integration**: Connect to Plaid, Stripe, or other financial services
- **Manual Entry**: Use Zapier's Webhook trigger for custom integrations

### 3. Configure the Action

**Choose "Webhooks by Zapier" as the action app**

**Settings:**
- **Action Event**: POST
- **URL**: `https://your-finaap-domain.com/api/expenses/webhook`
- **Payload Type**: JSON
- **Headers**: 
  - `Content-Type`: `application/json`
  - `Authorization`: `Bearer YOUR_ZAPIER_WEBHOOK_SECRET` (if using authentication)

**Data (JSON Body):**
\`\`\`json
{
  "userId": "{{user_id}}",
  "amount": "{{amount}}",
  "description": "{{description}}",
  "merchant": "{{merchant}}",
  "date": "{{date}}"
}
\`\`\`

### 4. Set Environment Variable (Optional)
For webhook authentication, add to your Vercel project:
\`\`\`
ZAPIER_WEBHOOK_SECRET=your-secret-key-here
\`\`\`

### 5. Test Your Zap
1. Add a test expense through your trigger source
2. Check if it appears in your Finaap dashboard
3. Verify the OpenAI classification is accurate

## How It Works

### Flow Diagram
\`\`\`
New Expense → Zapier Trigger → Webhook POST → OpenAI Classification → Database Save → Notification
\`\`\`

### Classification Process
1. **Zapier sends expense data** to the webhook endpoint
2. **OpenAI analyzes** the transaction using GPT-5
3. **AI determines**:
   - Category (housing, food, transportation, etc.)
   - Priority level (high/medium/low)
   - Whether it's recurring
   - Relevant tags and notes
4. **Data is saved** to your database with classifications
5. **Notification sent** based on priority level

## API Response

**Success Response:**
\`\`\`json
{
  "success": true,
  "expense": {
    "id": "exp_1234567890",
    "userId": "user_123",
    "amount": 49.99,
    "description": "Weekly groceries at Tesco",
    "category": "food",
    "priority": "medium",
    "isRecurring": true,
    "merchant": "Tesco",
    "tags": ["groceries", "weekly", "essentials"],
    "createdAt": "2025-01-10T12:00:00Z"
  },
  "classification": { /* AI classification details */ }
}
\`\`\`

**Error Response:**
\`\`\`json
{
  "success": false,
  "error": "Invalid amount",
  "details": "Amount must be a positive number"
}
\`\`\`

## Advanced Features

### Custom Categories
Modify `lib/expense-classifier.ts` to add custom categories specific to your needs.

### Notification Rules
Configure notification preferences in the `sendNotification` function:
- High priority: Immediate push notification
- Medium priority: Daily email digest
- Low priority: Weekly summary

### Multiple Zaps
Create different Zaps for different expense sources:
- Personal credit card → Personal expenses
- Business card → Business expenses
- Cash receipts → Manual entry

## Troubleshooting

### Webhook Not Receiving Data
1. Check the URL is correct and publicly accessible
2. Verify Zapier has permission to send webhooks
3. Check firewall/security settings

### Classification Not Working
1. Ensure OpenAI API is configured correctly
2. Check console logs for error messages
3. Verify the expense data format matches expected schema

### Authentication Errors
1. Verify `ZAPIER_WEBHOOK_SECRET` is set correctly
2. Check the Authorization header in Zapier settings
3. Ensure the token matches exactly (including `Bearer ` prefix)

## Support
For issues or questions, check the [Finaap documentation](https://finaap.com/docs) or contact support.
