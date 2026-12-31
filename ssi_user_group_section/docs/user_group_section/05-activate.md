# Activate User Group Section

> **Module:** `ssi_user_group_section`\
> **Model:** `user_group_section`\
> **Menu:** Settings > Technical > User Group Section > User Group Sections\
> **Actor:** `base.group_system` (Administration / Settings)\
> **Active:** `false` → `true`\
> **Requires:** `04-deactivate`

## Pre-Condition

- **Record:** The record is currently archived.
- **Access:** User is in the **Administration / Settings** group and developer mode is
  active (the menu is under **Technical**).

## Flow

1. Open the **Settings > Technical > User Group Section > User Group Sections** menu.
2. Enable the **Archived** filter in the search bar.
3. Find and open the record to reactivate.
4. Click **Action** > **Unarchive**. **(19.0/20.0: "Actions")**

## Post-Condition

- The **Archived** ribbon disappears and the record appears in the default list view
  again.
