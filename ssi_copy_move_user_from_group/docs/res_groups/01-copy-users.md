# Copy Users From Group

> **Module:** `ssi_copy_move_user_from_group`\
> **Model:** `res.groups`\
> **Menu:** Settings > Users & Companies > Groups\
> **Actor:** user in group _Administration / Access Rights_

## Pre-Condition

- **Record:** The source group and the destination group both exist and are not the same
  group.
- **Data:** The source group has at least one member.
- **Access:** User belongs to _Administration / Access Rights_, and developer mode is
  active (the **Groups** menu is only shown in developer mode).

## Flow

1. Open the **Settings > Users & Companies > Groups** menu.
2. Open the source group.
3. Click **Action**, then click **Copy/Move User From Group**.
4. In **Destination Group**, select the group that receives the members.
5. Click **Copy Users**.

## Post-Condition

- The wizard is closed and the source group is displayed again.
- The members of the source group are still listed in its **Users** tab.
- The same members are now also members of the destination group. Other groups of those
  users are not changed.
