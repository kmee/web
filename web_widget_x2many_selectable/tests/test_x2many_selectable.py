# Copyright 2026 KMEE (https://www.kmee.com.br)
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl.html)

from odoo.addons.base.tests.common import BaseCommon


class TestX2manySelectable(BaseCommon):
    def test_server_action_bound_to_lines_runs_on_selection(self):
        """The widget lists the actions bound to the model of the lines and
        runs them with the selected lines as active records."""
        company = self.env["res.partner"].create(
            {"name": "Company", "is_company": True}
        )
        contacts = self.env["res.partner"].create(
            [{"name": f"Contact {i}", "parent_id": company.id} for i in range(3)]
        )
        action = self.env["ir.actions.server"].create(
            {
                "name": "Archive contacts",
                "model_id": self.env.ref("base.model_res_partner").id,
                "binding_model_id": self.env.ref("base.model_res_partner").id,
                "state": "code",
                "code": "records.write({'active': False})",
            }
        )
        bindings = self.env["ir.actions.actions"].get_bindings("res.partner")
        self.assertIn(action.id, [item["id"] for item in bindings["action"]])
        selected = contacts[:2]
        action.with_context(
            active_model="res.partner",
            active_id=selected[0].id,
            active_ids=selected.ids,
        ).run()
        self.assertEqual(selected.mapped("active"), [False, False])
        self.assertTrue(contacts[2].active)
