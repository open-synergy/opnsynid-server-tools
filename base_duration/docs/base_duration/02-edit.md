# Edit Duration

> **Module:** `base_duration`\
> **Model:** `base.duration`\
> **Menu:** Settings > Technical > Resource > Duration\
> **Actor:** user in group _Administration / Settings_\
> **Requires:** `01-create`\
> **Inline Actions:** `action_generate_code` (Generate Code)

## Pre-Condition

- **Config:** To use **Generate Code**, an active `sequence.template` is set for
  `base.duration`; without it the button raises an error.
- **Access:** User is in group _Administration / Settings_ and developer mode is
  activated, because the **Technical** menu is only shown in developer mode.

## Flow

1. Open the **Settings > Technical > Resource > Duration** menu.
2. Find and open the record to edit.
3. Click the **Edit** button and change the required fields.
4. Click **Generate Code** to assign a code from the sequence template — for example
   after changing **Code** back to **/**.
5. Click **Save**.

## Post-Condition

- The record is updated with the new values.
