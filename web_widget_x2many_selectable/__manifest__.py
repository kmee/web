# Copyright 2026 KMEE (https://www.kmee.com.br)
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl.html)

{
    "name": "Web Widget X2many Selectable",
    "summary": "Select lines of x2many fields and run bulk actions on them",
    "category": "Web",
    "version": "18.0.1.0.0",
    "author": "KMEE, Odoo Community Association (OCA)",
    "website": "https://github.com/OCA/web",
    "license": "AGPL-3",
    "maintainers": ["mileo"],
    "development_status": "Beta",
    "depends": ["web"],
    "demo": [
        "demo/res_partner_demo.xml",
        "demo/ir_actions_server_demo.xml",
        "demo/res_partner_view_demo.xml",
    ],
    "assets": {
        "web.assets_backend": [
            "web_widget_x2many_selectable/static/src/**/*",
        ],
        "web.assets_unit_tests": [
            "web_widget_x2many_selectable/static/tests/**/*",
        ],
    },
    "installable": True,
}
