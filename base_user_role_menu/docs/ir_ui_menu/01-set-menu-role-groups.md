# Set Menu Role Groups

> **Module:** `base_user_role_menu`\
> **Model:** `ir.ui.menu`\
> **Menu:** Settings > Technical > User Interface > Menu Items\
> **Actor:** Administration / Settings (`base.group_system`)

## Pre-Condition

- **Data:** At least one user role exists.
- **Record:** The menu item to restrict exists.
- **Access:** User has the **Administration / Settings** group and developer mode is
  active.

## Flow

1. Open the **Settings > Technical > User Interface > Menu Items** menu.
2. Click the menu item that you want to restrict.
3. Click **Edit**.
4. On the **Access Rights** tab, tick the role groups that may see the menu item. Only
   groups that belong to a user role are listed.
5. Click **Save**.

## Post-Condition

- The menu item is assigned to the ticked role groups.
- Any group that does not belong to a user role is removed from the menu item when it is
  saved.

## Related Views

- The **Open Childs** button on the menu item list only opens the child menus of that
  item. It does not change any data.
