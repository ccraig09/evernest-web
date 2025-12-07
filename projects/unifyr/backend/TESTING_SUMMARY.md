# Backend Testing Summary

## Completed Tasks ✅

1. **Git Repository Cleaned**
   - All Unifyr files committed to main repository
   - Postman collection and testing guide added

2. **Postman Collection Created**
   - Complete API collection at `postman-collection.json`
   - Includes all endpoints organized by module
   - Collection variables configured
   - Auto-save scripts for tokens and IDs
   - Pre-request scripts for Bearer token injection

3. **Testing Guide Created**
   - Comprehensive guide at `POSTMAN_TESTING_GUIDE.md`
   - Step-by-step testing workflow
   - Troubleshooting section
   - Complete end-to-end flow example

## Next Steps for Testing

### 1. Start the Backend Server

```bash
cd Unifyr/unifyr-backend

# Install dependencies (if not done)
npm install

# Set up environment variables
# Create .env file with:
# DATABASE_URL="postgresql://user:password@localhost:5432/unifyr"
# JWT_SECRET="your-secret-key"
# JWT_REFRESH_SECRET="your-refresh-secret-key"
# PORT=3001

# Run database migrations
npm run prisma:migrate

# Generate Prisma Client
npm run prisma:generate

# Start development server
npm run start:dev
```

The backend will be available at: `http://localhost:3001/api/v1`

### 2. Import Postman Collection

**Option A: Manual Import (Recommended)**
1. Open Postman
2. Click **Import** (top left)
3. Select **File** tab
4. Navigate to `Unifyr/unifyr-backend/postman-collection.json`
5. Click **Import**

**Option B: Via Postman Web**
1. Open Postman web/app
2. Go to Collections
3. Click **Import**
4. Upload `postman-collection.json`

### 3. Verify Collection Variables

After importing, check collection variables:
1. Click on "Unifyr API" collection
2. Go to **Variables** tab
3. Verify `base_url` is set to: `http://localhost:3001/api/v1`

### 4. Test Health Endpoint

1. Select **Health Check** → **Health Check** request
2. Click **Send**
3. Expected: 200 OK with health status

### 5. Follow Testing Workflow

See `POSTMAN_TESTING_GUIDE.md` for complete workflow:

1. **Health Check** → Verify API is running
2. **Register Users** → Create HOST, VENDOR, ATTENDEE accounts
3. **Login** → Get JWT tokens
4. **Create Event** → As HOST
5. **Publish Event** → Creates threads
6. **Vendor Applications** → Submit and approve
7. **Event Registrations** → Register attendees
8. **Communication Threads** → Send messages

## Collection Features

### Auto-Save Variables

The collection automatically saves:
- `token` - Access token after login/register
- `refresh_token` - Refresh token
- `user_id` - Current user ID
- `event_id` - After creating event
- `application_id` - After creating vendor application
- `thread_id` - After getting threads
- Role-specific tokens (`vendor_token`, `attendee_token`)

### Pre-Request Scripts

- Automatically adds Bearer token to Authorization header
- No need to manually set headers for authenticated requests

### Test Scripts

- Validates response status codes (200, 201, 204)
- Saves IDs and tokens to collection variables
- Provides feedback in Test Results tab

## Testing Checklist

### Authentication ✅
- [ ] Register HOST user
- [ ] Register VENDOR user
- [ ] Register ATTENDEE user
- [ ] Login for each role
- [ ] Refresh token
- [ ] Logout

### Events 📅
- [ ] Create event (as HOST)
- [ ] List events
- [ ] Get event details
- [ ] Update event
- [ ] Publish event (creates HOST_VENDOR thread)
- [ ] Delete event

### Vendor Applications 🏪
- [ ] Create application (as VENDOR)
- [ ] List applications (as HOST)
- [ ] Approve application (adds vendor to thread)
- [ ] Reject application
- [ ] Get vendor's applications

### Registrations 🎫
- [ ] Register for event (as ATTENDEE, with community chat opt-in)
- [ ] Get attendee's registrations
- [ ] Cancel registration

### Threads 💬
- [ ] List threads for event
- [ ] Get thread with messages
- [ ] Send message
- [ ] Join ATTENDEE_COMMUNITY thread

## Troubleshooting

### Backend Not Starting
- Check if port 3001 is available: `lsof -ti:3001`
- Verify database connection in `.env`
- Check Prisma migrations: `npm run prisma:migrate`

### Postman Collection Issues
- Verify `base_url` variable is set correctly
- Check if backend is running before testing
- Review Test Results tab for errors

### Authentication Errors
- Verify tokens are being saved (check Variables tab)
- Re-login if token expired
- Check JWT secrets in backend `.env`

## Files Created

1. `postman-collection.json` - Complete API collection
2. `POSTMAN_TESTING_GUIDE.md` - Detailed testing instructions
3. `TESTING_SUMMARY.md` - This summary document

## Quick Start Command

```bash
# Terminal 1: Start backend
cd Unifyr/unifyr-backend
npm run start:dev

# Terminal 2: Test health endpoint
curl http://localhost:3001/api/v1/health
```

## Support

For issues:
1. Check backend logs in terminal
2. Review Postman Console (View → Show Postman Console)
3. Verify collection variables are set
4. Check `POSTMAN_TESTING_GUIDE.md` troubleshooting section

