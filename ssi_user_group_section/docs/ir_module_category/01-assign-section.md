# Assign a Section to an Application Category

> **Module:** `ssi_user_group_section`\
> **Model:** `ir.module.category`\
> **Menu:** Settings > Users & Companies > Application Categories\
> **Actor:** `base.group_system` (Administration / Settings)

## Pre-Condition

- **Record:** The application category exists.
- **Data:** At least one user group section exists.
- **Access:** User is in the **Administration / Settings** group and developer mode is
  active (the menu is only shown in developer mode).

## Flow

1. Open the **Settings > Users & Companies > Application Categories** menu.
2. Find and open the application category.
3. Click the **Edit** button.
4. In **User Group Section**, select the section under which the groups of this
   application must be shown. Leave it empty to manage them in the **Other Groups** tab
   of the user instead.
5. Click **Save**.

## Post-Condition

- The groups of the application are shown under the section on the **Access Rights** tab
  of each user.
