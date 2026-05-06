# Unexplored Features Test Plan

This test plan covers newly discovered features in the Intervu application that are not related to the core booking or scheduling workflows.

## 1. Candidate: Question Bank Interaction
**Title:** Filter and Save an Interview Question
**Objective:** Verify that a candidate can browse the question bank, filter by category/role, and save a question for later practice.
**Assumptions:** User is logged in as a Candidate and has no previously saved questions.

**Steps:**
1. Navigate to the Dashboard.
2. Click on the "Question Bank" card or navigate via `Navbar -> Practice -> All Questions`.
3. Locate the filter panel on the left/top.
4. Apply a filter for a specific role (e.g., "Frontend Developer").
5. Apply a filter for a specific category (e.g., "React").
6. Verify that the list of questions updates to match the selected filters.
7. Click the "Save" (bookmark) icon on the first question in the results list.
8. Navigate to `Avatar dropdown -> My Profile`.
9. Navigate to the "Saved Questions" tab.

**Expected Outcomes:**
- The filtered list only shows questions matching "Frontend Developer" and "React".
- The saved question appears accurately in the candidate's "Saved Questions" list in their profile.
**Success Criteria:** The question is successfully bookmarked and retrievable.

---

## 2. Candidate: Personalized Roadmap Navigation
**Title:** View Skill Details in Personalized Roadmap
**Objective:** Ensure the candidate can navigate their learning roadmap and view specific skill requirements.
**Assumptions:** User is logged in as a Candidate.

**Steps:**
1. Navigate via `Navbar -> My Journey -> My Roadmap`.
2. Observe the visual skill map/graph displaying different learning phases.
3. Click on a specific skill node (e.g., "JavaScript Basics").
4. A sidebar or modal should open detailing the skill.

**Expected Outcomes:**
- The roadmap renders correctly without broken links or missing nodes.
- Clicking a node opens a sidebar showing the skill description, suggested coaches, and related mock tests.
**Success Criteria:** The candidate can interact with roadmap nodes and access corresponding resources.

---

## 3. Candidate & Coach: Notification Management
**Title:** Mark Notifications as Read
**Objective:** Verify the real-time notification system updates correctly when a user interacts with it.
**Assumptions:** User is logged in and has at least one unread notification.

**Steps:**
1. Click the Bell icon in the Navbar to open the notification popover.
2. Verify the presence of an unread badge/indicator.
3. Click the "Mark all as read" button (or click an individual unread notification).
4. Close the popover by clicking outside.
5. Re-open the notification popover.

**Expected Outcomes:**
- The unread badge on the Bell icon disappears.
- All notifications in the popover are visually marked as read (e.g., background color change, unread dot disappears).
**Success Criteria:** The notification state is updated and persists across interactions.

---

## 4. Coach: Wallet and Withdrawal Request
**Title:** Request Earnings Withdrawal
**Objective:** Verify that a coach can view their wallet balance and submit a withdrawal request.
**Assumptions:** User is logged in as a Coach and has a positive available balance in their wallet.

**Steps:**
1. Navigate via `Navbar -> Operations -> Wallet`.
2. Verify the display of "Total Balance" and "Available for Withdrawal".
3. Click the "Request Withdrawal" button.
4. In the withdrawal modal/form, enter an amount equal to or less than the available balance.
5. Submit the request.

**Expected Outcomes:**
- The Wallet dashboard correctly loads the coach's financial data.
- The withdrawal request is accepted and appears in the "Withdrawal History" table with a "Pending" status.
- The available balance decreases correspondingly (if applicable based on business logic).
**Success Criteria:** A valid withdrawal request is successfully processed and logged.
