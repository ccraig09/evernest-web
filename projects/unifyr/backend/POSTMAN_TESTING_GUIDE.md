# Postman Testing Guide for Unifyr Backend API

## Prerequisites

1. **Backend Server Running**
   - Ensure the backend is running on `http://localhost:3001`
   - Start with: `cd Unifyr/unifyr-backend && npm run start:dev`

2. **Database Setup**
   - PostgreSQL database must be running
   - Migrations applied: `npm run prisma:migrate`
   - Environment variables configured (`.env` file)

3. **Postman Collection**
   - Import `postman-collection.json` into Postman
   - Collection is located at: `Unifyr/unifyr-backend/postman-collection.json`

## Importing the Collection

### Option 1: Import via Postman UI
1. Open Postman
2. Click **Import** button (top left)
3. Select **File** tab
4. Choose `postman-collection.json` from `Unifyr/unifyr-backend/`
5. Click **Import**

### Option 2: Import via Postman API (MCP)
The collection has been created in your Postman workspace (ID: 7124701)

## Collection Variables

The collection includes these variables (auto-populated by test scripts):

- `base_url`: `http://localhost:3001/api/v1`
- `token`: Access token (set after login)
- `refresh_token`: Refresh token (set after login)
- `user_id`: Current user ID
- `event_id`: Event ID (set after creating event)
- `application_id`: Application ID (set after creating application)
- `thread_id`: Thread ID (set after getting threads)
- `vendor_token`, `vendor_refresh_token`, `vendor_id`: For vendor user
- `attendee_token`, `attendee_refresh_token`, `attendee_id`: For attendee user

## Testing Workflow

### Step 1: Health Check ✅
**Request:** `GET /health`

This should return a 200 OK response confirming the API is running.

```json
{
  "status": "ok",
  "version": "1.0.0",
  "timestamp": "2025-11-06T10:00:00Z",
  "database": "connected"
}
```

### Step 2: Authentication Flow 🔐

#### 2.1 Register Users (All Roles)

**Register HOST:**
- Request: `POST /auth/register`
- Body:
```json
{
  "email": "host@example.com",
  "password": "SecurePassword123!",
  "name": "Event Host",
  "role": "HOST",
  "phone": "+1234567890"
}
```
- **Expected:** 201 Created
- **Auto-saves:** `token`, `refresh_token`, `user_id`

**Register VENDOR:**
- Same endpoint, change role to `"VENDOR"`
- **Auto-saves:** `vendor_token`, `vendor_refresh_token`, `vendor_id`

**Register ATTENDEE:**
- Same endpoint, change role to `"ATTENDEE"`
- **Auto-saves:** `attendee_token`, `attendee_refresh_token`, `attendee_id`

#### 2.2 Login
- Request: `POST /auth/login`
- Body:
```json
{
  "email": "host@example.com",
  "password": "SecurePassword123!"
}
```
- **Expected:** 200 OK with tokens
- **Auto-saves:** `token`, `refresh_token`, `user_id`

#### 2.3 Refresh Token
- Request: `POST /auth/refresh`
- Body:
```json
{
  "refreshToken": "{{refresh_token}}"
}
```
- **Expected:** 200 OK with new tokens

#### 2.4 Logout
- Request: `POST /auth/logout`
- Body:
```json
{
  "refreshToken": "{{refresh_token}}"
}
```
- **Expected:** 200 OK

### Step 3: User Profile 👤

#### 3.1 Get Profile
- Request: `GET /users/me`
- **Headers:** Auto-added Bearer token
- **Expected:** 200 OK with user data

#### 3.2 Update Profile
- Request: `PUT /users/me`
- Body:
```json
{
  "name": "Updated Name",
  "phone": "+1234567890"
}
```
- **Expected:** 200 OK

### Step 4: Events Management 📅

**Prerequisites:** Must be logged in as HOST

#### 4.1 Create Event
- Request: `POST /events`
- Body: (See collection for full example)
```json
{
  "name": "Tulsa Food Festival",
  "description": "Annual food festival featuring local vendors",
  "startDate": "2025-12-15T10:00:00Z",
  "endDate": "2025-12-15T18:00:00Z",
  "location": "Tulsa Convention Center",
  "address": "100 Civic Center",
  "city": "Tulsa",
  "state": "OK",
  "zipCode": "74103",
  ...
}
```
- **Expected:** 201 Created
- **Auto-saves:** `event_id`

#### 4.2 List Events
- Request: `GET /events?page=1&limit=20`
- **Expected:** 200 OK with paginated events

#### 4.3 Get Event
- Request: `GET /events/:id` (uses `{{event_id}}`)
- **Expected:** 200 OK with event details

#### 4.4 Update Event
- Request: `PUT /events/:id`
- Body:
```json
{
  "name": "Updated Event Name"
}
```
- **Expected:** 200 OK

#### 4.5 Publish Event
- Request: `POST /events/:id/publish`
- **Expected:** 200 OK
- **Note:** This creates the HOST_VENDOR thread automatically

#### 4.6 Delete Event
- Request: `DELETE /events/:id`
- **Expected:** 200 OK

### Step 5: Vendor Applications 🏪

**Prerequisites:** 
- Event must exist (`event_id` set)
- Login as VENDOR for creating applications
- Login as HOST (event owner) for approving/rejecting

#### 5.1 Create Application (as VENDOR)
- Request: `POST /events/:eventId/vendor-applications`
- Body:
```json
{
  "businessName": "Tulsa BBQ Co",
  "description": "Award-winning BBQ with 10 years experience",
  "productsServices": "BBQ plates, sandwiches, sides",
  "setupNotes": "Need 10x10 space",
  "specialRequirements": "Access to electrical outlet"
}
```
- **Expected:** 201 Created
- **Auto-saves:** `application_id`

#### 5.2 List Applications (as HOST)
- Request: `GET /events/:eventId/vendor-applications`
- **Expected:** 200 OK with applications list

#### 5.3 Approve Application (as HOST)
- Request: `PUT /events/:eventId/vendor-applications/:applicationId/approve`
- **Expected:** 200 OK
- **Note:** This adds the vendor to the HOST_VENDOR thread

#### 5.4 Reject Application (as HOST)
- Request: `PUT /events/:eventId/vendor-applications/:applicationId/reject`
- Body:
```json
{
  "reason": "Application does not meet requirements"
}
```
- **Expected:** 200 OK

#### 5.5 Get My Applications (as VENDOR)
- Request: `GET /vendor/applications`
- **Expected:** 200 OK with vendor's applications

### Step 6: Event Registrations 🎫

**Prerequisites:**
- Event must be PUBLISHED
- Login as ATTENDEE

#### 6.1 Register for Event
- Request: `POST /events/:eventId/register`
- Body:
```json
{
  "rsvpStatus": "CONFIRMED",
  "ticketCount": 2,
  "optedIntoCommunityChat": true
}
```
- **Expected:** 201 Created
- **Note:** If `optedIntoCommunityChat: true`, attendee is added to ATTENDEE_COMMUNITY thread

#### 6.2 Get My Registrations
- Request: `GET /attendee/registrations`
- **Expected:** 200 OK with attendee's registrations

#### 6.3 Cancel Registration
- Request: `DELETE /events/:eventId/register`
- **Expected:** 200 OK

### Step 7: Communication Threads 💬

**Prerequisites:**
- Event must exist
- User must be a participant (HOST, approved VENDOR, or registered ATTENDEE)

#### 7.1 Get Event Threads
- Request: `GET /events/:eventId/threads`
- **Expected:** 200 OK with threads list
- **Auto-saves:** `thread_id` (first thread)

#### 7.2 Get Thread with Messages
- Request: `GET /threads/:threadId?page=1&limit=50`
- **Expected:** 200 OK with thread and messages

#### 7.3 Send Message
- Request: `POST /threads/:threadId/messages`
- Body:
```json
{
  "content": "What time should we arrive for setup?"
}
```
- **Expected:** 201 Created

#### 7.4 Join Thread (for ATTENDEE_COMMUNITY)
- Request: `POST /events/:eventId/threads/:threadId/join`
- **Expected:** 200 OK
- **Note:** Only for ATTENDEE_COMMUNITY threads (opt-in)

## Complete Testing Flow Example

Here's a complete end-to-end flow:

1. ✅ **Health Check** → Verify API is running
2. 🔐 **Register HOST** → Get host token
3. 📅 **Create Event** → Get event_id
4. 📅 **Publish Event** → Creates HOST_VENDOR thread
5. 🔐 **Register VENDOR** → Get vendor token
6. 🏪 **Create Vendor Application** → Get application_id
7. 🔐 **Login as HOST** → Switch to host token
8. 🏪 **Approve Application** → Vendor added to thread
9. 💬 **Get Event Threads** → See HOST_VENDOR thread
10. 💬 **Send Message** → Test messaging
11. 🔐 **Register ATTENDEE** → Get attendee token
12. 🎫 **Register for Event** (with community chat opt-in) → Attendee added to community thread
13. 💬 **Get Thread** → See messages in community thread

## Troubleshooting

### Common Issues

1. **401 Unauthorized**
   - Check if token is set in collection variables
   - Verify token hasn't expired
   - Re-login to get fresh token

2. **403 Forbidden**
   - Verify user has correct role (HOST, VENDOR, or ATTENDEE)
   - Check if user owns the resource (for update/delete operations)

3. **404 Not Found**
   - Verify `event_id`, `application_id`, or `thread_id` variables are set
   - Check if resource exists in database

4. **500 Internal Server Error**
   - Check backend logs
   - Verify database connection
   - Check environment variables

### Checking Collection Variables

In Postman:
1. Click on collection name
2. Go to **Variables** tab
3. Verify all variables are set correctly
4. Check if `base_url` is `http://localhost:3001/api/v1`

### Viewing Test Results

After each request:
1. Check **Test Results** tab in Postman
2. Verify status code tests pass
3. Check **Console** for any script errors

## Tips

1. **Use Collection Runner** for automated testing:
   - Right-click collection → **Run collection**
   - Select requests to run
   - View summary of all tests

2. **Save Responses** for reference:
   - Right-click response → **Save Response**
   - Useful for debugging

3. **Use Environments** for different stages:
   - Create environments for `development`, `staging`, `production`
   - Update `base_url` per environment

4. **Monitor Variables**:
   - Use Postman Console to see variable changes
   - View → Show Postman Console

## Next Steps

After testing:
1. Review all test results
2. Document any issues found
3. Update collection with additional test cases
4. Create environment-specific collections if needed

