# Deactivate User Group Section

> **Module:** `ssi_user_group_section`\
> **Model:** `user_group_section`\
> **Menu:** Settings > Technical > User Group Section > User Group Sections\
> **Actor:** `base.group_system` (Administration / Settings)\
> **Active:** `true` → `false`\
> **Requires:** `01-create`

## Pre-Condition

- **Record:** The record is currently active.
- **Access:** User is in the **Administration / Settings** group and developer mode is
  active (the menu is under **Technical**).

## Flow

1. Open the **Settings > Technical > User Group Section > User Group Sections** menu.
2. Find and open the record to deactivate.
3. Click **Action** > **Archive**. **(19.0/20.0: "Actions")**
4. Click **OK** to confirm. **(19.0/20.0: "Archive")**

## Post-Condition

- The record shows the **Archived** ribbon and no longer appears in the default list
  view.
