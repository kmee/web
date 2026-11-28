// License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl.html)

import {X2ManyField, x2ManyField} from "@web/views/fields/x2many/x2many_field";
import {ActionMenus} from "@web/search/action_menus/action_menus";
import {_t} from "@web/core/l10n/translation";
import {onWillStart} from "@odoo/owl";
import {registry} from "@web/core/registry";
import {useService} from "@web/core/utils/hooks";

const STATIC_ACTIONS_GROUP_NUMBER = 1;

export class X2ManySelectable extends X2ManyField {
    static template = "web_widget_x2many_selectable.X2ManySelectable";
    static components = {...X2ManyField.components, ActionMenus};

    setup() {
        super.setup();
        this.notification = useService("notification");
        this.orm = useService("orm");
        this.bindings = {};
        this.activeIds = [];
        onWillStart(async () => {
            this.bindings = await this.orm.call("ir.actions.actions", "get_bindings", [
                this.list.resModel,
            ]);
        });
    }

    get rendererProps() {
        const props = super.rendererProps;
        if (this.props.viewMode === "list") {
            props.allowSelectors = true;
        }
        return props;
    }

    get selectedRecords() {
        return this.props.viewMode === "list"
            ? this.list.records.filter((record) => record.selected)
            : [];
    }

    get actionMenuItems() {
        const action = [];
        if (this.activeActions.onDelete) {
            action.push({
                key: "delete",
                description: this.isMany2Many ? _t("Remove") : _t("Delete"),
                callback: () => this.onDeleteSelected(),
                groupNumber: STATIC_ACTIONS_GROUP_NUMBER,
            });
        }
        action.push(...(this.bindings.action || []));
        return {action, print: this.bindings.report || []};
    }

    getActiveIds() {
        return this.activeIds;
    }

    unselectAll() {
        for (const record of this.list.records) {
            record._toggleSelection(false);
        }
    }

    async onDeleteSelected() {
        const records = this.selectedRecords;
        for (const record of records) {
            await this.activeActions.onDelete(record);
        }
    }

    /**
     * Server actions and reports read the database: pending changes of the
     * form are saved first and lines that do not exist yet are not accepted.
     */
    async shouldExecuteAction(item) {
        if (item.callback) {
            return true;
        }
        const records = this.selectedRecords;
        if (records.some((record) => !record.resId)) {
            this.notification.add(
                _t("Save the record before running an action on new lines."),
                {type: "warning"}
            );
            return false;
        }
        const ids = records.map((record) => record.resId);
        if (this.props.record.dirty && !(await this.props.record.save())) {
            return false;
        }
        this.activeIds = ids;
        return true;
    }

    async onActionExecuted() {
        await this.props.record.load();
    }
}

export const x2ManySelectable = {
    ...x2ManyField,
    component: X2ManySelectable,
    displayName: _t("Relational table with selection"),
};

registry.category("fields").add("x2many_selectable", x2ManySelectable);
