# Delete Public Holidays

> **Module:** `base_public_holiday`\
> **Model:** `base.public.holiday`\
> **Menu:** Settings > Technical > Resource > Public Holidays\
> **Actor:** user in group _Administration / Settings_\
> **Requires:** `01-create`

## Pre-Condition

- **Record:** The public holiday calendar exists.
- **Access:** User is in group _Administration / Settings_ and has developer mode
  activated, so that the **Technical** menu is visible.

## Flow

1. Open the **Settings > Technical > Resource > Public Holidays** menu.
2. Open the public holiday calendar to delete.
3. Click **Action** > **Delete**.
4. Click **Ok** to confirm.

## Post-Condition

- The calendar is permanently removed together with access to it from the list.
