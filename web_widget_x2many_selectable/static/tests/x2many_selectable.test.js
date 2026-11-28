import {
    contains,
    defineModels,
    fields,
    models,
    mountView,
    onRpc,
} from "@web/../tests/web_test_helpers";
import {describe, expect, test} from "@odoo/hoot";

describe.current.tags("desktop");

class Main extends models.Model {
    line_ids = fields.One2many({relation: "line", relation_field: "main_id"});

    _records = [{id: 1, line_ids: [1, 2, 3]}];
}

class Line extends models.Model {
    main_id = fields.Many2one({relation: "main"});
    name = fields.Char();

    _records = [
        {id: 1, main_id: 1, name: "First"},
        {id: 2, main_id: 1, name: "Second"},
        {id: 3, main_id: 1, name: "Third"},
    ];
}

defineModels([Main, Line]);

const arch = `
    <form>
        <field name="line_ids" widget="x2many_selectable">
            <list editable="bottom">
                <field name="name"/>
            </list>
        </field>
    </form>`;

describe("X2ManySelectable", () => {
    test("actions menu appears only with selected lines", async () => {
        onRpc("ir.actions.actions", "get_bindings", () => ({}));
        await mountView({type: "form", resModel: "main", resId: 1, arch});
        expect(".o_list_record_selector").toHaveCount(4);
        expect(".o_x2many_selectable_actions").toHaveCount(0);
        await contains(".o_data_row:eq(0) .o_list_record_selector input").click();
        expect(".o_x2many_selectable_actions").toHaveCount(1);
        await contains(".o_x2many_selectable_unselect").click();
        expect(".o_x2many_selectable_actions").toHaveCount(0);
    });

    test("delete removes all the selected lines", async () => {
        onRpc("ir.actions.actions", "get_bindings", () => ({}));
        await mountView({type: "form", resModel: "main", resId: 1, arch});
        await contains(".o_data_row:eq(0) .o_list_record_selector input").click();
        await contains(".o_data_row:eq(1) .o_list_record_selector input").click();
        await contains(
            ".o_x2many_selectable_actions .o_cp_action_menus button"
        ).click();
        await contains(".o-dropdown-item:contains(Delete)").click();
        expect(".o_data_row").toHaveCount(1);
        expect(".o_data_row .o_data_cell").toHaveText("Third");
    });
});
