// License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl.html)

import {StaticList} from "@web/model/relational_model/static_list";
import {patch} from "@web/core/utils/patch";

// The list renderer reads the selection from the list it is given, but only
// the main list of a view (DynamicList) keeps one. A x2many field gets a
// StaticList, so it receives the same behavior here.
patch(StaticList.prototype, {
    get selection() {
        return this.records.filter((record) => record.selected);
    },

    get isDomainSelected() {
        return false;
    },

    toggleSelection() {
        const select = this.selection.length !== this.records.length;
        for (const record of this.records) {
            record._toggleSelection(select);
        }
    },
});
