# Assign Other Groups to a User

> **Module:** `ssi_user_group_section`\
> **Model:** `res.users`\
> **Menu:** Settings > Users & Companies > Users\
> **Actor:** `base.group_system` (Administration / Settings)

## Pre-Condition

- **Record:** The user exists.
- **Data:** The group to assign belongs to an application category without a user group
  section.
- **Access:** User is in the **Administration / Settings** group.

## Flow

1. Open the **Settings > Users & Companies > Users** menu.
2. Find and open the user.
3. Click the **Edit** button.
4. Open the **Other Groups** tab and click **Add a line**. In the dialog, select the
   groups:
   - **Group**: tick one or more groups and click **Select**.
5. Click **Save**.

## Post-Condition

- The selected groups are assigned to the user and listed on the **Other Groups** tab.
