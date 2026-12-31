# Copy User Role

> **Module:** `base_user_copy_user_role`\
> **Model:** `res.users`\
> **Menu:** Settings > Users & Companies > Users\
> **Actor:** user in group _Administration / Access Rights_

## Pre-Condition

- **Data:** A source user that has at least one role line exists.
- **Data:** A target user, different from the source user, exists.
- **Access:** User is in group _Administration / Access Rights_.

## Flow

1. Open the **Settings > Users & Companies > Users** menu.
2. Open the target user.
3. Click **Action > Copy User Role**.
4. In **User**, select the source user. The target user is not offered.
5. Click **Copy**.

## Post-Condition

- The **Roles** tab of the target user lists the same roles, with the same validity
  dates, as the source user.
- The roles the target user had before are removed.
