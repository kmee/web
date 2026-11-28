To use the widget, set it on a one2many or many2many field displayed as a list:

```xml
<field name="line_ids" widget="x2many_selectable">
    <list editable="bottom">
        <field name="name"/>
    </list>
</field>
```

On the form:

1. Tick the checkbox of one or more lines, or the one in the header to select
   them all.
2. Open the **Actions** menu that appears above the list and choose
   **Delete**, or one of the server actions bound to the model of the lines.
3. Server actions run on the saved lines. If the form has pending changes, it
   is saved first; lines that were not saved yet cannot be selected for a
   server action.

With the demo data, go to *Settings > Technical > Selectable contacts (demo)*,
open the company *Metalúrgica Santa Rita*, select some of its contacts and use
the **Actions** menu.
