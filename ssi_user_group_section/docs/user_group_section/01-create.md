# Create User Group Section

> **Module:** `ssi_user_group_section`\
> **Model:** `user_group_section`\
> **Menu:** Settings > Technical > User Group Section > User Group Sections\
> **Actor:** `base.group_system` (Administration / Settings)\
> **Inline Actions:** `action_generate_code` (Generate Code)

## Pre-Condition

- **Access:** User is in the **Administration / Settings** group and developer mode is
  active (the menu is under **Technical**).

## Flow

1. Open the **Settings > Technical > User Group Section > User Group Sections** menu.
2. Click the **New** button. **(14.0: "Create")**
3. Fill in the required fields:
   - **Name** _(required)_: Name shown as the section separator on the user **Access
     Rights** tab.
   - **Code** _(required)_: A unique code, or `/` if no code is needed. When a sequence
     template exists for this model, **Generate Code** in the header can assign it after
     saving.
4. Set **Sequence** to control the order of the sections; lower numbers come first.
5. Click **Save**.

## Post-Condition

- A new, active user group section is created and can be assigned to an application
  category.
