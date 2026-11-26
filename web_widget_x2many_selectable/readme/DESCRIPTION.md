This module adds the widget `x2many_selectable` for one2many and many2many
fields shown as a list in a form view.

The widget adds a checkbox to every line of the list. While at least one line
is selected, an *Actions* menu appears above the list with:

- **Delete** (**Remove** on many2many fields), which removes all the selected
  lines at once;
- the server actions and reports bound to the model of the lines, as in the
  *Actions* menu of a list view.
