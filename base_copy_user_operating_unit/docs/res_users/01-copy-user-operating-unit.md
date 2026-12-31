# Copy User Operating Unit (User)

> **Module:** `base_copy_user_operating_unit`\
> **Model:** `res.users`\
> **Menu:** Settings > Users & Companies > Users\
> **Actor:** user in group _Access Rights_ (`base.group_erp_manager`)

## Pre-Condition

- **Data:** The source user has at least one Allowed Operating Unit and a Default
  Operating Unit.
- **Data:** The target users exist.
- **Access:** User is in the group _Access Rights_ (`base.group_erp_manager`).

## Flow

1. Open the **Settings > Users & Companies > Users** menu.
2. Open the target user. To copy to several users at once, select them in the list
   instead.
3. Click **Action > Copy User Operating Unit**.
4. In **User**, select the source user. The target users are not offered.
5. Keep **Copy Allowed Operating Units** checked and, in **Allowed OU Mode**, select
   **Replace** (the Allowed Operating Units of the target users are overwritten) or
   **Merge** (they are added to the existing ones). Keep **Copy Default Operating Unit**
   checked to copy the Default Operating Unit as well.
6. Click **Copy**.

## Post-Condition

- The dialog is closed.
- The target users have the Allowed Operating Units of the source user, replaced or
  merged according to **Allowed OU Mode**.
- The Default Operating Unit of the target users is the one of the source user.
