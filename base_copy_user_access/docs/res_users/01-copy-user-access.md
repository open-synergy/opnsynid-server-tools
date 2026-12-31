# Copy User Access

> **Module:** `base_copy_user_access`\
> **Model:** `res.users`\
> **Menu:** Settings > Users & Companies > Users\
> **Actor:** `base.group_erp_manager`

## Pre-Condition

- **Record:** The users who receive the access rights exist.
- **Record:** Another user with the wanted access rights exists. This is the source
  user.
- **Access:** User is a member of the **Access Rights** administration group
  (`base.group_erp_manager`).

## Flow

1. Open the **Settings > Users & Companies > Users** menu.
2. In the list, tick the checkbox of each user who receives the access rights.
3. Open the **Action** menu, then click **Copy User Access**.
4. In **User**, select the source user. The users ticked in the list are not offered.
5. Click the **Copy** button.

## Post-Condition

- The dialog is closed.
- The access groups of each ticked user are replaced with the access groups of the
  source user.
