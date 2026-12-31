# Delete User Group Section

> **Module:** `ssi_user_group_section`\
> **Model:** `user_group_section`\
> **Menu:** Settings > Technical > User Group Section > User Group Sections\
> **Actor:** `base.group_system` (Administration / Settings)\
> **Requires:** `01-create`

## Pre-Condition

- **Record:** The user group section to delete exists.
- **Access:** User is in the **Administration / Settings** group and developer mode is
  active (the menu is under **Technical**).

## Flow

1. Open the **Settings > Technical > User Group Section > User Group Sections** menu.
2. Find and open the record to delete.
3. Click **Action** > **Delete**. **(19.0/20.0: "Actions")**
4. Click **OK** to confirm. **(19.0/20.0: "Delete")**

## Post-Condition

- The user group section is permanently removed from the system.
- Application categories that used it have no section any more.
