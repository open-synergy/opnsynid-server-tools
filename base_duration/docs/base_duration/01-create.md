# Create Duration

> **Module:** `base_duration`\
> **Model:** `base.duration`\
> **Menu:** Settings > Technical > Resource > Duration\
> **Actor:** user in group _Administration / Settings_\
> **Active:** `—` → `true`\
> **Inline Actions:** `action_generate_code` (Generate Code)

## Pre-Condition

- **Config:** To use **Generate Code**, an active `sequence.template` is set for
  `base.duration`; without it the button raises an error.
- **Access:** User is in group _Administration / Settings_ and developer mode is
  activated, because the **Technical** menu is only shown in developer mode.

## Flow

1. Open the **Settings > Technical > Resource > Duration** menu.
2. Click the **Create** button.
3. Fill in the required fields:
   - **Name** _(required)_: Enter the name of the duration.
   - **Code** _(required)_: Enter a unique code, or enter **/** to assign it with
     **Generate Code**.
   - **Number of Days** _(required)_: Enter the number of days counted after the offsets
     below are applied. Keep **0** to count no days.
4. Optionally, set the offsets applied to the start date. A field left at **0** is
   ignored:
   - **Year**, **Month**, **Day**: Replace the year, month, or day of the start date.
   - **Years**, **Months**, **Weeks**, **Days**: Add that many years, months, weeks, or
     days to the start date.
   - **Weekday**: Move to that weekday on or after the date (**1** is Tuesday, **6** is
     Sunday).
5. Optionally, adjust the counting rules:
   - **Include Weekend**: Count Saturdays and Sundays as days. Off by default.
   - **Include Public Holiday**: Add one day for each public holiday in the counted
     range. On by default.
6. Click **Generate Code** to assign a code from the sequence template. Only a record
   whose **Code** is **/** receives a new code.
7. Click **Save**.

## Post-Condition

- A new duration is created, is active, and is listed in the Duration menu.
