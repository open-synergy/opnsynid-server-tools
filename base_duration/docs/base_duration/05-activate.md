# Activate Duration

> **Module:** `base_duration`\
> **Model:** `base.duration`\
> **Menu:** Settings > Technical > Resource > Duration\
> **Actor:** user in group _Administration / Settings_\
> **Active:** `false` → `true`\
> **Requires:** `04-deactivate`

## Pre-Condition

- **Record:** The record is currently archived.
- **Access:** User is in group _Administration / Settings_ and developer mode is
  activated, because the **Technical** menu is only shown in developer mode.

## Flow

1. Open the **Settings > Technical > Resource > Duration** menu.
2. Enable the **Archived** filter in the search bar.
3. Select one or more records to reactivate (check the checkbox).
4. Click **Action** > **Unarchive**. No confirmation dialog appears.

## Post-Condition

- The records are restored and appear again in the default list view.
