# How to Test the Unifyr Backend in Postman

## Quick Start Guide

### Step 1: Start the Backend

```bash
cd Unifyr/unifyr-backend

# Install dependencies (if needed)
npm install

# Set up environment variables
# Create .env file with your database URL and JWT secrets

# Run migrations
npm run prisma:migrate

# Generate Prisma Client
npm run prisma:generate

# Start the server
npm run start:dev
```

You should see:
```
🚀 Unifyr Backend API running on: http://localhost:3001/api/v1
📊 Health check: http://localhost:3001/api/v1/health
```

### Step 2: Import Postman Collection

1. **Open Postman** (Desktop app or web)

2. **Click Import** button (top left corner)

3. **Select File** tab

4. **Navigate to:** `Unifyr/unifyr-backend/postman-collection.json`

5. **Click Import**

You should now see "Unifyr API" collection in your Postman sidebar.

### Step 3: Verify Collection Setup

1. **Click on "Unifyr API" collection** in the sidebar

2. **Click the "Variables" tab**

3. **Verify `base_url`** is set to: `http://localhost:3001/api/v1`

   If not, update it manually.

### Step 4: Test Health Endpoint

1. **Expand "Health Check" folder** in the collection

2. **Click "Health Check" request**

3. **Click "Send"** button

4. **Expected Result:**
   - Status: `200 OK`
   - Response body should show health status

If this works, your backend is running correctly! ✅

## Complete Testing Flow

### Phase 1: Authentication Setup

#### 1. Register a HOST User
- **Request:** `Authentication` → `Register - HOST`
- **Click Send**
- **Check:** Status should be `201 Created`
- **Note:** Token is automatically saved to collection variables

#### 2. Register a VENDOR User
- **Request:** `Authentication` → `Register - VENDOR`
- **Click Send**
- **Check:** Status should be `201 Created`
- **Note:** Vendor token is saved separately

#### 3. Register an ATTENDEE User
- **Request:** `Authentication` → `Register - ATTENDEE`
- **Click Send**
- **Check:** Status should be `201 Created`

#### 4. Login (Optional - to refresh tokens)
- **Request:** `Authentication` → `Login`
- **Update email** in body if needed
- **Click Send**
- **Check:** Status should be `200 OK`

### Phase 2: Create and Publish Event

**Switch to HOST token:**
1. Click on collection → Variables tab
2. Verify `token` variable has a value (from registration)

#### 1. Create Event
- **Request:** `Events` → `Create Event`
- **Click Send**
- **Check:** Status should be `201 Created`
- **Note:** `event_id` is automatically saved

#### 2. List Events
- **Request:** `Events` → `List Events`
- **Click Send**
- **Check:** Should see your created event

#### 3. Get Event Details
- **Request:** `Events` → `Get Event`
- **Click Send**
- **Check:** Should return full event details

#### 4. Publish Event
- **Request:** `Events` → `Publish Event`
- **Click Send**
- **Check:** Status should be `200 OK`
- **Important:** This creates the HOST_VENDOR communication thread

### Phase 3: Vendor Application Flow

**Switch to VENDOR token:**
1. In collection Variables, you need to manually set the Authorization header
2. Or create a new request with vendor_token in Authorization header

#### 1. Create Vendor Application
- **Request:** `Vendor Applications` → `Create Application`
- **Click Send**
- **Check:** Status should be `201 Created`
- **Note:** `application_id` is automatically saved

#### 2. Switch Back to HOST Token
- Update Authorization header to use `token` variable (HOST token)

#### 3. List Applications (as HOST)
- **Request:** `Vendor Applications` → `List Applications (HOST)`
- **Click Send**
- **Check:** Should see the vendor application

#### 4. Approve Application
- **Request:** `Vendor Applications` → `Approve Application`
- **Click Send**
- **Check:** Status should be `200 OK`
- **Note:** Vendor is now added to HOST_VENDOR thread

### Phase 4: Event Registration

**Switch to ATTENDEE token:**
- Update Authorization header to use `attendee_token` variable

#### 1. Register for Event
- **Request:** `Event Registrations` → `Register for Event`
- **Body:** Make sure `optedIntoCommunityChat: true`
- **Click Send**
- **Check:** Status should be `201 Created`
- **Note:** Attendee is added to ATTENDEE_COMMUNITY thread

#### 2. Get My Registrations
- **Request:** `Event Registrations` → `Get My Registrations (ATTENDEE)`
- **Click Send**
- **Check:** Should see your registration

### Phase 5: Communication Threads

#### 1. Get Event Threads
- **Request:** `Communication Threads` → `Get Event Threads`
- **Click Send**
- **Check:** Should see HOST_VENDOR and ATTENDEE_COMMUNITY threads
- **Note:** `thread_id` is automatically saved

#### 2. Get Thread with Messages
- **Request:** `Communication Threads` → `Get Thread`
- **Click Send**
- **Check:** Should see thread details and messages

#### 3. Send Message
- **Request:** `Communication Threads` → `Send Message`
- **Update content** in body if needed
- **Click Send**
- **Check:** Status should be `201 Created`

#### 4. Join Thread (if needed)
- **Request:** `Communication Threads` → `Join Thread`
- **Click Send**
- **Check:** Status should be `200 OK`

## Tips for Testing

### 1. View Collection Variables
- Click collection name → Variables tab
- See all saved tokens and IDs
- Manually update if needed

### 2. Check Test Results
- After each request, check the **Test Results** tab
- Green checkmarks = tests passed
- Red X = tests failed

### 3. Use Postman Console
- **View** → **Show Postman Console**
- See all requests/responses
- Debug variable issues

### 4. Switch Between User Roles

**Method 1: Update Authorization Header Manually**
1. Click on request
2. Go to **Headers** tab
3. Update Authorization: `Bearer {{vendor_token}}` or `Bearer {{attendee_token}}`

**Method 2: Update Collection Variable**
1. Collection → Variables tab
2. Temporarily set `token` to `vendor_token` value
3. Remember to switch back!

### 5. Run Collection Automatically
1. Right-click collection → **Run collection**
2. Select requests to run
3. Click **Run Unifyr API**
4. View summary of all tests

## Common Issues & Solutions

### Issue: 401 Unauthorized
**Solution:**
- Check if token is set in collection variables
- Verify Authorization header is present
- Re-login to get fresh token

### Issue: 403 Forbidden
**Solution:**
- Verify user has correct role (HOST, VENDOR, ATTENDEE)
- Check if user owns the resource
- Ensure event is published before vendor applications

### Issue: 404 Not Found
**Solution:**
- Verify `event_id`, `application_id`, or `thread_id` variables are set
- Check if resource exists (create it first)
- Verify URL path is correct

### Issue: Variables Not Saving
**Solution:**
- Check Test Results tab for script errors
- Verify response format matches expected structure
- Manually set variables if needed

### Issue: Backend Not Responding
**Solution:**
- Verify backend is running: `curl http://localhost:3001/api/v1/health`
- Check backend logs in terminal
- Verify port 3001 is not in use by another process

## Testing Checklist

Use this checklist to ensure all endpoints work:

- [ ] Health check returns 200 OK
- [ ] Can register HOST user
- [ ] Can register VENDOR user
- [ ] Can register ATTENDEE user
- [ ] Can login and get tokens
- [ ] Can create event (as HOST)
- [ ] Can list events
- [ ] Can get event details
- [ ] Can publish event (creates thread)
- [ ] Can create vendor application (as VENDOR)
- [ ] Can list applications (as HOST)
- [ ] Can approve application (adds vendor to thread)
- [ ] Can register for event (as ATTENDEE)
- [ ] Can get event threads
- [ ] Can get thread with messages
- [ ] Can send message in thread
- [ ] Can join ATTENDEE_COMMUNITY thread

## Next Steps

After testing:
1. ✅ Document any bugs or issues found
2. ✅ Update collection with additional test cases
3. ✅ Create environment-specific collections (dev, staging, prod)
4. ✅ Set up automated testing with Collection Runner
5. ✅ Share collection with team members

## Additional Resources

- **Full Testing Guide:** `POSTMAN_TESTING_GUIDE.md`
- **Testing Summary:** `TESTING_SUMMARY.md`
- **API Documentation:** `../API_ROUTES.md`
- **Backend README:** `README.md`

Happy Testing! 🚀

