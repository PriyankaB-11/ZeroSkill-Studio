# 🧪 Testing Guide - Full Flow Verification

## Prerequisites
✅ API keys configured in `.env` file
✅ Dev server running (`npm run dev`)
✅ Browser open at http://localhost:8080/

## Test Flow Checklist

### 1. Landing Page Test (Index.tsx)

**URL**: `http://localhost:8080/`

#### Visual Checks:
- [ ] Page loads without errors
- [ ] Navigation bar displays "ZeroSkill Studio" logo
- [ ] Language selector shows: English, हिन्दी, தமிழ், తెలుగు, বাংলা
- [ ] High contrast and large text buttons work
- [ ] Hero section displays correctly
- [ ] "Create My Campaign" button is visible
- [ ] "See Examples" button is visible
- [ ] Feature cards display (6 cards total)
- [ ] Template buttons show: 🏆 Hackathon, 🩸 Blood Donation, 🎪 College Fest, 💚 NGO Drive
- [ ] Footer displays correctly

#### Interaction Tests:
- [ ] Click language selector buttons - they highlight when selected
- [ ] Click "Create My Campaign" - navigates to `/create`
- [ ] Click template buttons - navigates to `/create`

**Expected Result**: Smooth navigation to create page

---

### 2. Create Page - Input Step (Create.tsx)

**URL**: `http://localhost:8080/create`

#### Visual Checks:
- [ ] Navigation bar shows "Create Campaign"
- [ ] Back arrow button visible (returns to home)
- [ ] Title: "What's your event about?"
- [ ] Language selector displays 5 languages
- [ ] Text area for prompt input is visible
- [ ] Microphone button in text area (bottom right)
- [ ] Quick templates display (4 buttons)
- [ ] Target audience selector (3 options)
- [ ] Two toggle switches: Low Bandwidth Mode, Privacy Mode
- [ ] "Generate Campaign" button visible with sparkles icon

#### API Key Status Check:
**If API keys are missing:**
- [ ] Yellow warning box appears
- [ ] Shows which keys are missing (Groq/OpenAI)
- [ ] Links to get API keys are clickable

**If API keys are configured:**
- [ ] No warning box appears
- [ ] Ready to generate

#### Interaction Tests:

**Test 1: Text Input**
1. Type in text area: "AI workshop next Sunday at college"
2. [ ] Text appears correctly
3. [ ] Cursor moves naturally

**Test 2: Language Selection**
1. Click "हिन्दी" button
2. [ ] Button becomes highlighted with gradient
3. [ ] Other language buttons return to normal state

**Test 3: Quick Templates**
1. Click "🏆 Hackathon" template
2. [ ] Text area fills with template prompt
3. [ ] Can edit the pre-filled text

**Test 4: Audience Selection**
1. Click "School Students"
2. [ ] Button highlights with teal gradient
3. [ ] Other audience buttons return to normal

**Test 5: Toggles**
1. Click "Low Bandwidth Mode" toggle
2. [ ] Toggle switches from left to right
3. [ ] Background color changes to primary
4. Click again to disable
5. [ ] Toggle returns to left
6. Repeat for "Privacy Mode"

**Test 6: Microphone Button (Simulated)**
1. Click microphone button
2. [ ] Button animates with pulse effect
3. [ ] After 1.5s, text area fills with sample text
4. [ ] Microphone icon changes to MicOff during recording

**Expected Result**: All inputs work smoothly

---

### 3. Generate Campaign - Loading Step

#### Trigger:
Click "Generate Campaign" button with a prompt entered

#### What Happens:

**If API Keys Missing:**
- [ ] Error toast appears: "Missing API keys: ..."
- [ ] Stays on input page
- [ ] No generation starts

**If API Keys Present:**
1. [ ] Screen transitions to generation view
2. [ ] Large sparkles icon animates (pulse effect)
3. [ ] Title: "Generating your campaign"
4. [ ] Subtitle: "This usually takes a few seconds"

#### Three-Step Progress:
- [ ] **Step 1**: "AI Text Generation" - Groq LLaMA 3
  - Icon changes to checkmark when complete
  - Background highlights in primary color
  - Description: "Generating content with Groq LLaMA 3..."

- [ ] **Step 2**: "Image Generation" - DALL-E
  - Activates after Step 1
  - Icon changes to checkmark when complete
  - Description: "Creating poster with DALL-E..."

- [ ] **Step 3**: "Finalizing"
  - Quality checks
  - Icon changes to checkmark when complete
  - Description: "Running quality checks..."

#### Progress Bar:
- [ ] Progress bar fills from 0% to 100%
- [ ] Percentage text updates
- [ ] Smooth animation

**Expected Duration**: 12-18 seconds total
- Groq (text): 1-3 seconds
- DALL-E (image): 10-15 seconds  
- Finalize: instant

**If Error Occurs:**
- [ ] Error toast appears with message
- [ ] Returns to input page
- [ ] Check browser console (F12) for error details

---

### 4. Output Page - Campaign Results

#### After generation completes, screen shows:

**Navigation Bar:**
- [ ] "New Campaign" button (returns to input)
- [ ] "ZeroSkill Studio" title
- [ ] Language badge shows selected language

**Header:**
- [ ] Title: "Your Campaign is Ready! 🎉"
- [ ] Subtitle about reviewing and exporting

**Tab Navigation:**
- [ ] 7 tabs visible: Poster, Social, Reel Script, Website, QR Signup, AI Report, Team
- [ ] Active tab has gradient background
- [ ] Icons display correctly next to labels

---

### 5. Tab-by-Tab Testing

#### TAB 1: Poster 📊

**Visual Elements:**
- [ ] Left side: Poster preview
  - [ ] AI-generated image from DALL-E (if not in low bandwidth mode)
  - [ ] Gradient overlay if no image
  - [ ] Event badge: "{Audience} Event"
  - [ ] Poster title in large, bold text
  - [ ] Event date displayed
  - [ ] Event venue displayed
  - [ ] "Register Now →" button

- [ ] Right side: Edit controls
  - [ ] "Edit Poster Details" heading
  - [ ] Three input fields:
    - [ ] Title (editable)
    - [ ] Date (editable)
    - [ ] Venue (editable)
  - [ ] "Download Poster" button

**Interactions:**
1. Edit title field
   - [ ] Can type new text
   - [ ] Left side updates? (currently static, future feature)

2. Click "Download Poster"
   - [ ] Success toast appears: "Poster downloaded!"

**Expected Result**: Poster displays with AI content and image

---

#### TAB 2: Social Media 📱

**Visual Elements:**
- [ ] Card with border and padding
- [ ] Heading: "Instagram Caption"
- [ ] Caption text (2-3 engaging sentences)
- [ ] Row of hashtag badges (5+ hashtags)
- [ ] Each hashtag has blue/purple styling
- [ ] "Copy All" button with copy icon

**Interactions:**
1. Click "Copy All" button
   - [ ] Success toast: "Copied to clipboard!"
   - [ ] Paste in notepad - caption + hashtags appear

**Content Quality Check:**
- [ ] Caption is engaging and relevant
- [ ] Hashtags are appropriate for the event
- [ ] Language matches selected language
- [ ] Tone matches target audience

---

#### TAB 3: Reel Script 🎬

**Visual Elements:**
- [ ] Card with border
- [ ] Heading: "30-Second Reel Script"
- [ ] Badge: "~30 sec"
- [ ] Script text with structure:
  - HOOK: Opening line
  - BODY: Main content
  - CTA: Call to action
- [ ] Two buttons:
  - [ ] "Copy Script" button
  - [ ] "Play AI Voice" button (coming soon)

**Interactions:**
1. Click "Copy Script"
   - [ ] Success toast: "Copied to clipboard!"
   - [ ] Paste works correctly

2. Click "Play AI Voice"
   - [ ] Info toast: "🔊 AI voice coming soon!"

**Content Quality Check:**
- [ ] Script follows HOOK → BODY → CTA structure
- [ ] Engaging opening hook
- [ ] Clear call to action
- [ ] Appropriate length (~30 seconds when read)

---

#### TAB 4: Website 🌐

**Visual Elements:**
- [ ] Mini website preview in card
- [ ] Gradient header bar (purple/blue)
- [ ] Event title centered
- [ ] Event description below title
- [ ] Two info boxes in grid:
  - [ ] 📅 Date box
  - [ ] 📍 Venue box
- [ ] "Register Now" button with gradient
- [ ] "Copy Website Link" button below preview

**Interactions:**
1. Click "Copy Website Link"
   - [ ] Success toast: "Website link copied!"

**Content Quality Check:**
- [ ] Clean, professional layout
- [ ] Information is clearly organized
- [ ] Gradient matches brand colors

---

#### TAB 5: QR Signup 📱

**Visual Elements:**

**Left Side - Registration Form:**
- [ ] Heading: "Registration Form"
- [ ] Three input fields:
  - [ ] Full Name placeholder
  - [ ] Email Address placeholder
  - [ ] College Name placeholder
- [ ] "Register" button with gradient

**Right Side - QR Code:**
- [ ] Text: "Scan to register"
- [ ] QR code displayed (180x180px)
- [ ] QR code has white background
- [ ] "Download QR" button below

**Interactions:**
1. Type in form fields
   - [ ] Text entry works

2. Click "Register" button
   - [ ] Success toast: "Registration submitted!"

3. Click "Download QR"
   - [ ] Success toast: "QR code downloaded!"

4. Scan QR code with phone
   - [ ] Opens: https://zeroskill.studio/register

---

#### TAB 6: AI Report 🛡️

**Visual Elements:**

**Score Cards (3 cards in grid):**
- [ ] Bias Score: Large number (92), "text-secondary" color
- [ ] Safety Score: Large number (97), "text-secondary" color
- [ ] Cultural Sensitivity: Large number (88), "text-primary" color
- [ ] Each has label below score

**Attribution Notice Card:**
- [ ] Heading: "Attribution Notice"
- [ ] Text: "Content generated using AI patterns..."

**Explainability Summary Card:**
- [ ] Heading: "Explainability Summary"
- [ ] Detailed explanation of generation process
- [ ] Mentions selected language
- [ ] States no personal data used

**Content Quality Check:**
- [ ] Scores are reasonable (85-97 range)
- [ ] Text explains AI process clearly
- [ ] Language-specific mention is accurate

---

#### TAB 7: Team 👥

**Visual Elements:**

**Team Members Section:**
- [ ] Heading: "Team Members"
- [ ] Input field: "Add teammate name"
- [ ] "Add" button with gradient
- [ ] Area to display teammate badges
- [ ] Default message: "No teammates added yet."

**Comments Section:**
- [ ] Heading: "Comments"
- [ ] Input field: "Add a comment..."
- [ ] Message icon button

**Interactions:**

1. **Add Teammate:**
   - Type name: "John Doe"
   - Click "Add"
   - [ ] Success toast: "Teammate added!"
   - [ ] Badge appears with user icon
   - [ ] Input field clears

2. **Add Multiple Teammates:**
   - Add 2-3 more names
   - [ ] All badges display in wrapped row

3. **Press Enter to Add:**
   - Type name and press Enter
   - [ ] Teammate added without clicking button

4. **Add Comment:**
   - Type: "Great campaign!"
   - Click message icon
   - [ ] Success toast: "Comment posted!"
   - [ ] Input field clears

---

### 6. Navigation Flow Tests

#### Test A: Start New Campaign
1. On output page, click "New Campaign" button
   - [ ] Returns to input page
   - [ ] Form is cleared
   - [ ] Can generate new campaign

#### Test B: Return Home
1. On create page, click back arrow
   - [ ] Returns to landing page
   - [ ] Landing page displays correctly

#### Test C: Direct URL Access
1. Type URL: `http://localhost:8080/create`
   - [ ] Create page loads directly
2. Type URL: `http://localhost:8080/invalid`
   - [ ] 404 page displays

---

### 7. Multi-Language Test

**Test each language:**

#### English (en):
1. Select English
2. Prompt: "AI workshop next Sunday"
3. Generate
4. [ ] All content in English
5. [ ] Professional tone
6. [ ] Hashtags in English

#### Hindi (hi):
1. Select हिन्दी
2. Prompt: "AI कार्यशाला रविवार को"
3. Generate
4. [ ] All content in Hindi (Devanagari script)
5. [ ] Natural Hindi phrasing
6. [ ] Hashtags mix Hindi/English

#### Tamil (ta):
1. Select தமிழ்
2. Prompt: "AI பட்டறை ஞாயிறு"
3. Generate
4. [ ] All content in Tamil script
5. [ ] Natural Tamil expressions

#### Telugu (te):
1. Select తెలుగు
2. Generate with Telugu prompt
3. [ ] All content in Telugu script

#### Bengali (bn):
1. Select বাংলা
2. Generate with Bengali prompt
3. [ ] All content in Bengali script

---

### 8. Error Handling Tests

#### Test A: Empty Prompt
1. Leave prompt empty
2. Click "Generate Campaign"
3. [ ] Error toast: "Please enter your campaign idea"
4. [ ] Stays on input page

#### Test B: Missing API Keys
1. Remove API keys from `.env`
2. Restart server
3. Visit create page
4. [ ] Yellow warning appears
5. [ ] Links to get keys are present
6. Try to generate
7. [ ] Error toast about missing keys

#### Test C: Invalid API Key
1. Use fake API key in `.env`
2. Try to generate
3. [ ] Error toast with API error message
4. [ ] Returns to input page
5. [ ] Check console for detailed error

#### Test D: Network Error
1. Disconnect internet
2. Try to generate
3. [ ] Error toast appears
4. [ ] Returns to input page

---

### 9. Low Bandwidth Mode Test

1. Enable "Low Bandwidth Mode" toggle
2. Generate campaign
3. [ ] Text generation works (Groq)
4. [ ] Image generation is skipped
5. [ ] Poster shows gradient background instead
6. [ ] All other tabs work normally
7. [ ] Generation is faster (~3 seconds total)
8. [ ] No DALL-E API cost incurred

---

### 10. Performance Tests

#### Generation Speed:
- [ ] Text generation: 1-3 seconds
- [ ] Image generation: 10-15 seconds
- [ ] Total: 12-18 seconds

#### Page Load:
- [ ] Landing page loads < 1 second
- [ ] Create page loads < 1 second
- [ ] Output renders instantly after generation

#### Responsiveness:
1. Resize browser window
   - [ ] Mobile view (< 768px) works
   - [ ] Tablet view (768-1024px) works
   - [ ] Desktop view (> 1024px) works

2. Check on actual mobile device (optional)
   - [ ] Touch interactions work
   - [ ] Scrolling is smooth
   - [ ] Buttons are tappable

---

### 11. Browser Console Check

Press F12 to open developer tools:

**Console Tab:**
- [ ] No red errors (fatal errors)
- [ ] Yellow warnings are acceptable (CSS, browserslist)
- [ ] Look for API key warnings if keys missing
- [ ] Check for network errors

**Network Tab:**
1. Generate campaign
2. Check API calls:
   - [ ] POST to `api.groq.com` (text generation)
   - [ ] POST to `api.openai.com` (image generation)
   - [ ] Both return 200 OK status

---

## Success Criteria

### ✅ Full Pass Requirements:
- [ ] All pages load without errors
- [ ] Navigation works smoothly
- [ ] Input validation works
- [ ] API keys properly configured
- [ ] Generation completes successfully
- [ ] All 7 tabs display content
- [ ] AI-generated content is relevant
- [ ] DALL-E image appears on poster
- [ ] All interactions work (buttons, toggles, inputs)
- [ ] Toasts appear for feedback
- [ ] Multi-language support works
- [ ] Error handling is graceful

### ⚠️ Known Limitations (Expected):
- Editing poster details doesn't update preview (static)
- AI voice feature not implemented (shows "coming soon")
- Comments aren't persisted (in-memory only)
- No actual registration backend
- Website link is placeholder
- QR code links to example URL

---

## Troubleshooting

### If generation fails:
1. Check `.env` file exists and has keys
2. Verify keys are valid (no extra spaces)
3. Check browser console for errors
4. Verify internet connection
5. Check API service status:
   - Groq: https://status.groq.com
   - OpenAI: https://status.openai.com

### If images don't appear:
1. Check OpenAI billing is set up
2. Enable "Low Bandwidth Mode" to skip images
3. Check console for DALL-E errors
4. Verify you have OpenAI credits

### If text is in wrong language:
1. Verify correct language selected
2. Groq might default to English for some prompts
3. Try rephrasing prompt in target language

---

## API Cost During Testing

**Per Test Campaign:**
- Groq (text): $0.00 (free tier)
- DALL-E (image): ~$0.08
- Total: ~$0.08 per campaign

**10 Test Campaigns:**
- Total cost: ~$0.80

**Tip**: Use Low Bandwidth Mode for most tests to save costs!

---

## Final Checklist

- [ ] All visual elements display correctly
- [ ] All interactions work as expected
- [ ] API integration successful
- [ ] Content quality is high
- [ ] Performance is acceptable
- [ ] Error handling works
- [ ] Multi-language support verified
- [ ] Mobile responsiveness checked
- [ ] No critical console errors
- [ ] Ready for demo/production

---

**Test completed by:** _________________
**Date:** _________________
**Result:** ⭐ Pass / ❌ Fail
**Notes:** _________________
