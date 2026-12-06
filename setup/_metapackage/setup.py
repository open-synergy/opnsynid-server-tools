import setuptools

with open('VERSION.txt', 'r') as f:
    version = f.read().strip()

setuptools.setup(
    name="odoo14-addons-open-synergy-opnsynid-server-tools",
    description="Meta package for open-synergy-opnsynid-server-tools Odoo addons",
    version=version,
    install_requires=[
        'odoo14-addon-base_auth_mail_otp',
        'odoo14-addon-base_auth_mail_otp_admin_passkey',
        'odoo14-addon-base_auth_mail_otp_password_security',
        'odoo14-addon-base_copy_user_access',
        'odoo14-addon-base_copy_user_operating_unit',
        'odoo14-addon-base_custom_system_parameter',
        'odoo14-addon-base_duration',
        'odoo14-addon-base_public_holiday',
        'odoo14-addon-base_user_copy_user_role',
        'odoo14-addon-base_user_role_menu',
        'odoo14-addon-ssi_activity',
        'odoo14-addon-ssi_base_import_xml',
        'odoo14-addon-ssi_copy_move_user_from_group',
        'odoo14-addon-ssi_frequency',
        'odoo14-addon-ssi_super_calendar',
        'odoo14-addon-ssi_user_group_m2m',
        'odoo14-addon-ssi_user_group_section',
        'odoo14-addon-test_base_auth_mail_otp',
        'odoo14-addon-test_base_duration',
    ],
    classifiers=[
        'Programming Language :: Python',
        'Framework :: Odoo',
        'Framework :: Odoo :: 14.0',
    ]
)
